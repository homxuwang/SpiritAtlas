/**
 * Platform Bridge for Xiaohongshu Mini-Tool Container (window.xhs.miniTool.*) & Web Preview.
 *
 * Strictly complies with the Xiaohongshu Mini-Tool Container Specification (v1.11.1):
 *  - §3.3 postNote (photo_publish 图文笔记发布)
 *  - §3.4 saveImageToPhotosAlbum (保存图片到相册, 客户端 9.42+)
 *  - §3.5 writeTempFile (base64 转容器临时文件)
 *  - §3.6 getLaunchOptions & buildVersion 判断
 *  - §3.7 getStorage / setStorage (小工具容器存储, 客户端 9.46.0+)
 *  - §3.13 vibrateShort (触感反馈, 客户端 9.50+)
 *  - §3.17 share (拉起小工具分享面板：小工具卡片 / 结果图片, 客户端 9.53+, 仅全屏容器)
 *
 * Contains ZERO forbidden Web APIs (no navigator.clipboard, no execCommand('copy'),
 * no a[download], no fetch/XHR, no window.open).
 */

import { getActiveShareUrl } from '../config/share';

interface XhsMiniToolEnv {
  buildVersion?: number | string;
}

interface XhsLaunchOptions {
  miniToolEnv?: XhsMiniToolEnv;
}

interface XhsApiError {
  errMsg?: string;
  errCode?: number;
}

interface XhsMiniToolApi {
  getLaunchOptions?: () => Promise<XhsLaunchOptions>;
  getStorage?: (options: { key: string }) => Promise<{ data?: string; errMsg?: string }>;
  setStorage?: (options: { key: string; data: string }) => Promise<{ errMsg?: string }>;
  writeTempFile?: (options: { data: string }) => Promise<{ filePath: string; errMsg?: string }>;
  saveImageToPhotosAlbum?: (options: { filePath: string }) => Promise<{ errMsg?: string }>;
  postNote?: (options: {
    title?: string;
    content?: string;
    pageType?: 'video_publish' | 'photo_publish' | 'slides_edit';
    mediaInfo: {
      image_resources?: Array<{ url: string }>;
      video_resources?: { video_url: string; cover_url?: string };
      live_photo_resources?: Array<{ url: string; video_url: string }>;
    };
  }) => Promise<{ errMsg?: string }>;
  share?: (
    options:
      | { type: 'card' }
      | { type: 'image'; image_resource: string }
  ) => Promise<{ errMsg?: string }>;
  vibrateShort?: (options?: { type?: 'light' | 'medium' | 'heavy' }) => Promise<{ errMsg?: string }>;
}

interface XhsContainerGlobal {
  launchOptions?: XhsLaunchOptions;
  miniTool?: XhsMiniToolApi;
}

declare global {
  interface Window {
    xhs?: XhsContainerGlobal;
  }
}

export type BridgeActionResult = {
  ok: boolean;
  via: 'xhs' | 'web-share' | 'web-fallback';
  message: string;
};

const STORAGE_MIN_CLIENT_VERSION = 9460; // 客户端 9.46.0
const SAVE_ALBUM_MIN_CLIENT_VERSION = 9420; // 客户端 9.42.0
const VIBRATE_MIN_CLIENT_VERSION = 9500; // 客户端 9.50.0
const SHARE_MIN_CLIENT_VERSION = 9530; // 客户端 9.53.0

let shareInFlight = false;

function getXhs(): XhsContainerGlobal | undefined {
  return typeof window !== 'undefined' ? window.xhs : undefined;
}

function getMiniTool(): XhsMiniToolApi | undefined {
  return getXhs()?.miniTool;
}

function readBuildVersion(launchOptions?: XhsLaunchOptions): number | null {
  const value = launchOptions?.miniToolEnv?.buildVersion;
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  if (!/^[1-9]\d{6,}$/.test(String(value))) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

/**
 * §3.6 Client version detection.
 * Ignores the last 3 build digits: e.g. 9531004 -> 9531 (client 9.53.1).
 */
async function getClientVersion(): Promise<number | null> {
  const xhs = getXhs();
  const syncBuild = readBuildVersion(xhs?.launchOptions);
  if (syncBuild !== null) {
    return Math.floor(syncBuild / 1000);
  }
  const miniTool = getMiniTool();
  if (!miniTool || typeof miniTool.getLaunchOptions !== 'function') {
    return null;
  }
  try {
    const opts = await miniTool.getLaunchOptions();
    const asyncBuild = readBuildVersion(opts);
    return asyncBuild !== null ? Math.floor(asyncBuild / 1000) : null;
  } catch {
    return null;
  }
}

/**
 * §3.5 Converts large Canvas base64 data URI into a container temp filePath when available.
 */
async function resolveMediaPath(dataUrl: string): Promise<string> {
  const miniTool = getMiniTool();
  if (miniTool && typeof miniTool.writeTempFile === 'function') {
    try {
      const res = await miniTool.writeTempFile({ data: dataUrl });
      if (res?.filePath) return res.filePath;
    } catch {
      // Fallback to direct base64 data URI
    }
  }
  return dataUrl;
}

function mapShareErrorMessage(err: unknown): string {
  const e = err as XhsApiError | undefined;
  switch (e?.errCode) {
    case 15501:
      return '图鉴卡图片解析失败，请稍后重试';
    case 15502:
      return '请在全屏小工具模式下点击分享给好友';
    case 15503:
      return '今日分享次数已达上限，明天再来分享吧';
    case 10001:
      return '分享参数异常，请重试';
    default:
      return '分享面板已关闭';
  }
}

export const platformBridge = {
  isXiaohongshuContainer(): boolean {
    return Boolean(getMiniTool());
  },

  /**
   * §3.7 Compliant Storage Read:
   * - Inside XHS container (client >= 9.46.0): uses miniTool.getStorage only (no browser fallback on error/unknown version).
   * - Inside XHS container (client explicitly < 9.46.0) or outside XHS container (dev preview): uses localStorage.
   */
  async getStorageItem(key: string): Promise<string | null> {
    const miniTool = getMiniTool();
    if (miniTool) {
      const clientVersion = await getClientVersion();
      if (clientVersion === null) {
        return null;
      }
      if (clientVersion >= STORAGE_MIN_CLIENT_VERSION) {
        if (typeof miniTool.getStorage !== 'function') return null;
        try {
          const res = await miniTool.getStorage({ key });
          return typeof res?.data === 'string' && res.data.length > 0 ? res.data : null;
        } catch {
          return null;
        }
      }
      // Explicitly below 9.46.0 compatibility path
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    }

    // Standard browser preview outside XHS container
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },

  /**
   * §3.7 Compliant Storage Write.
   */
  async setStorageItem(key: string, value: string): Promise<boolean> {
    const miniTool = getMiniTool();
    if (miniTool) {
      const clientVersion = await getClientVersion();
      if (clientVersion === null) {
        return false;
      }
      if (clientVersion >= STORAGE_MIN_CLIENT_VERSION) {
        if (typeof miniTool.setStorage !== 'function') return false;
        try {
          const res = await miniTool.setStorage({ key, data: value });
          return Boolean(res && res.errMsg === 'setStorage:ok');
        } catch {
          return false;
        }
      }
      // Explicitly below 9.46.0 compatibility path
      try {
        window.localStorage.setItem(key, value);
        return true;
      } catch {
        return false;
      }
    }

    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * §3.13 Haptic feedback (XHS client 9.50+).
   */
  haptic(style: 'light' | 'medium' = 'light'): void {
    const miniTool = getMiniTool();
    if (miniTool && typeof miniTool.vibrateShort === 'function') {
      void getClientVersion().then((ver) => {
        if (ver !== null && ver < VIBRATE_MIN_CLIENT_VERSION) return;
        miniTool.vibrateShort?.({ type: style }).catch(() => {});
      });
    }
  },

  /**
   * Compliant text selection helper (device-capabilities.md §2: no navigator.clipboard or execCommand).
   */
  selectElementText(element: HTMLElement | null): boolean {
    if (!element || typeof window === 'undefined' || !window.getSelection) {
      return false;
    }
    try {
      const range = document.createRange();
      range.selectNodeContents(element);
      const selection = window.getSelection();
      if (!selection) return false;
      selection.removeAllRanges();
      selection.addRange(range);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * §3.4 Save generated PNG card to system photo album (XHS 9.42+).
   * Avoids forbidden a[download] API.
   */
  async saveImageCard(dataUrl: string): Promise<BridgeActionResult> {
    const miniTool = getMiniTool();
    if (miniTool && typeof miniTool.saveImageToPhotosAlbum === 'function') {
      const ver = await getClientVersion();
      if (ver !== null && ver < SAVE_ALBUM_MIN_CLIENT_VERSION) {
        return {
          ok: false,
          via: 'xhs',
          message: '请升级小红书 App 至 9.42 及以上版本，或长按图片保存',
        };
      }
      try {
        const filePath = await resolveMediaPath(dataUrl);
        await miniTool.saveImageToPhotosAlbum({ filePath });
        return { ok: true, via: 'xhs', message: '高清图鉴卡已保存到系统相册 ✨' };
      } catch {
        return { ok: false, via: 'xhs', message: '未获得相册权限，可长按图片手动保存' };
      }
    }

    return {
      ok: true,
      via: 'web-fallback',
      message: '请长按上方 3:4 图鉴卡保存相册（小红书 App 内支持一键存相册）',
    };
  },

  /**
   * §3.3 One-click publish as Xiaohongshu photo note (图文笔记).
   * Enforces official 20-char title limit and uses writeTempFile when available.
   */
  async postPhotoNote(options: {
    title: string;
    content: string;
    imageDataUrl: string;
  }): Promise<BridgeActionResult> {
    const safeTitle = options.title.trim().slice(0, 20);
    const safeContent = options.content.trim().slice(0, 1000);
    const miniTool = getMiniTool();

    if (miniTool && typeof miniTool.postNote === 'function') {
      try {
        const mediaUrl = await resolveMediaPath(options.imageDataUrl);
        await miniTool.postNote({
          title: safeTitle,
          content: safeContent,
          pageType: 'photo_publish',
          mediaInfo: {
            image_resources: [{ url: mediaUrl }],
          },
        });
        return { ok: true, via: 'xhs', message: '已唤起小红书图文发布页 ✨' };
      } catch {
        return {
          ok: false,
          via: 'xhs',
          message: '发布页已取消或暂不可用，可先保存图鉴卡再发布',
        };
      }
    }

    return {
      ok: false,
      via: 'web-fallback',
      message: '小红书 App 内将直接唤起图文发布页；当前可长按保存图鉴卡发布',
    };
  },

  /**
   * §3.17 One-click share to Xiaohongshu friends (客户端 9.53+, 仅全屏容器可用).
   * - mode='card': shares the mini-tool card so friends can click directly into the quiz.
   * - mode='image': shares the generated 3:4 result card image via Xiaohongshu DM.
   */
  async shareToFriends(options: {
    mode: 'card' | 'image';
    title: string;
    text: string;
    imageDataUrl?: string;
  }): Promise<BridgeActionResult> {
    if (shareInFlight) {
      return { ok: false, via: 'xhs', message: '分享面板正在拉起，请稍候…' };
    }

    const miniTool = getMiniTool();
    if (miniTool && typeof miniTool.share === 'function') {
      const ver = await getClientVersion();
      if (ver !== null && ver < SHARE_MIN_CLIENT_VERSION) {
        return {
          ok: false,
          via: 'xhs',
          message: '请将小红书 App 更新至 9.53 及以上版本使用一键分享',
        };
      }

      shareInFlight = true;
      try {
        if (options.mode === 'image' && options.imageDataUrl) {
          const mediaRef = await resolveMediaPath(options.imageDataUrl);
          await miniTool.share({ type: 'image', image_resource: mediaRef });
        } else {
          await miniTool.share({ type: 'card' });
        }
        return { ok: true, via: 'xhs', message: '已拉起小红书好友分享面板 ✨' };
      } catch (err) {
        return { ok: false, via: 'xhs', message: mapShareErrorMessage(err) };
      } finally {
        shareInFlight = false;
      }
    }

    const configuredUrl = getActiveShareUrl();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: options.title,
          text: options.text,
          ...(configuredUrl ? { url: configuredUrl } : {}),
        });
        return { ok: true, via: 'web-share', message: '已调起系统分享 ✨' };
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          return { ok: false, via: 'web-share', message: '已取消分享' };
        }
      }
    }

    return {
      ok: false,
      via: 'web-fallback',
      message: '请在小红书 App 全屏小工具内点击一键分享给好友',
    };
  },
};
