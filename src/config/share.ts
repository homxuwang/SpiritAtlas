/**
 * 小工具上线后的分享链接与二维码配置中心
 *
 * 正式上线小红书小工具后，只需修改以下任一项（或通过 .env 配置）：
 * 1. 填入官方小工具链接 `toolUrl`（或设置环境变量 VITE_XHS_TOOL_URL）：
 *    - 一键发布图文、分享好友、复制文案时将自动附带该链接
 *    - 3:4 高清图鉴卡右下角将自动离线生成可扫码的二维码
 * 2. 或放入官方小工具二维码图片到 public/tool-qr.png，并将 `qrImageUrl` 设为 './tool-qr.png'
 *    （优先使用官方图片，纯本地打包，100% 兼容小红书小工具离线沙箱）
 */

const envUrl = (import.meta.env.VITE_XHS_TOOL_URL as string | undefined)?.trim() ?? '';
const envQr = (import.meta.env.VITE_XHS_TOOL_QR_IMAGE as string | undefined)?.trim() ?? '';

export const SHARE_CONFIG = {
  /** 正式上线后的小红书小工具链接，例如：https://www.xiaohongshu.com/minitool/xxxx */
  toolUrl: envUrl,

  /** 可选：官方小工具二维码本地图片路径（相对路径），例如 './tool-qr.png' */
  qrImageUrl: envQr,

  /** 小工具对外展示名称 */
  toolName: '灵魂动物图鉴',

  /** 卡片右下角二维码下方引导文案 */
  qrCaption: '扫码测本命动物',

  /** 尚未配置正式链接时的默认引导文案 */
  fallbackEntryHint: '点击笔记左下角小工具，或在小红书搜「灵魂动物图鉴」立即来测',
} as const;

export function getActiveShareUrl(): string {
  return SHARE_CONFIG.toolUrl.trim();
}

export function getActiveQrImageUrl(): string {
  return SHARE_CONFIG.qrImageUrl.trim();
}

/**
 * 为一键发布图文、好友分享、复制文案统一拼接小工具入口链接或引导语
 */
export function buildShareContent(baseText: string): string {
  const cleanBase = baseText.trim();
  const url = getActiveShareUrl();
  if (url) {
    return `${cleanBase}\n🔗 立即测测你的本命动物：${url}`;
  }
  return `${cleanBase}\n✨ ${SHARE_CONFIG.fallbackEntryHint}`;
}
