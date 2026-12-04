import { useCallback, useRef, useState } from 'react';
import { AnimalAvatar } from '../components/AnimalAvatar';
import { CardExportModal } from '../components/CardExportModal';
import {
  IconBack,
  IconCard,
  IconFriends,
  IconNote,
  IconShare,
} from '../components/Icons';
import { RarityBadge } from '../components/RarityBadge';
import { ShareSheetModal } from '../components/ShareSheetModal';
import { TraitBars } from '../components/TraitBars';
import { buildShareContent } from '../config/share';
import { renderShareCardPng } from '../engine/cardRenderer';
import type { MatchOutput, ThemeConfig } from '../engine/types';
import { platformBridge } from '../platform/bridge';

interface ResultPageProps {
  theme: ThemeConfig;
  match: MatchOutput;
  onRetake: () => void;
  onGoHome: () => void;
  onNotify: (msg: string) => void;
}

export function ResultPage({
  theme,
  match,
  onRetake,
  onGoHome,
  onNotify,
}: ResultPageProps) {
  const { profile, matchPercent, dimensionScores } = match;
  const [copyIdx, setCopyIdx] = useState(0);
  const [exportImgUrl, setExportImgUrl] = useState<string | null>(null);
  const [shareSheetOpen, setShareSheetOpen] = useState(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);

  // Cache rendered 3:4 PNG per test match so publish / share / save are instant
  const cachedPngRef = useRef<{ timestamp: number; url: string } | null>(null);
  const shareCopyRef = useRef<HTMLDivElement | null>(null);

  const noteTitle = `测出我是「${profile.name}型」精神动物`.slice(0, 20);
  const baseShareText =
    profile.shareTemplates[copyIdx % profile.shareTemplates.length] ??
    `测出来我是「${profile.name}型」精神动物！快来测你的本命动物～ #精神动物图鉴`;
  const shareText = buildShareContent(baseShareText);

  const bestAnimal = theme.results.find((r) => r.id === profile.matches.best);
  const complementAnimal = theme.results.find((r) => r.id === profile.matches.complement);
  const bffAnimal = theme.results.find((r) => r.id === profile.matches.bff);

  const ensureCardPng = useCallback(async (): Promise<string> => {
    if (cachedPngRef.current?.timestamp === match.timestamp) {
      return cachedPngRef.current.url;
    }
    const dataUrl = await renderShareCardPng(theme, match);
    cachedPngRef.current = { timestamp: match.timestamp, url: dataUrl };
    return dataUrl;
  }, [theme, match]);

  const handleOpenPreviewModal = async () => {
    if (busyAction) return;
    platformBridge.haptic('medium');
    setBusyAction('preview');
    try {
      const dataUrl = await ensureCardPng();
      setExportImgUrl(dataUrl);
    } catch {
      onNotify('图鉴卡生成失败，请重试');
    } finally {
      setBusyAction(null);
    }
  };

  const handlePublishNote = async () => {
    if (busyAction) return;
    platformBridge.haptic('medium');
    setBusyAction('note');
    try {
      const dataUrl = await ensureCardPng();
      const res = await platformBridge.postPhotoNote({
        title: noteTitle,
        content: shareText,
        imageDataUrl: dataUrl,
      });
      setShareSheetOpen(false);
      onNotify(res.message);
      if (res.via === 'web-fallback') {
        setExportImgUrl(dataUrl);
      }
    } catch {
      onNotify('图文笔记准备失败，请重试');
    } finally {
      setBusyAction(null);
    }
  };

  const handleShareImageToFriend = async () => {
    if (busyAction) return;
    platformBridge.haptic('medium');
    setBusyAction('image');
    try {
      const dataUrl = await ensureCardPng();
      const res = await platformBridge.shareToFriends({
        mode: 'image',
        title: noteTitle,
        text: shareText,
        imageDataUrl: dataUrl,
      });
      setShareSheetOpen(false);
      onNotify(res.message);
    } catch {
      onNotify('分享失败，请重试');
    } finally {
      setBusyAction(null);
    }
  };

  const handleShareCardToFriend = async () => {
    if (busyAction) return;
    platformBridge.haptic('light');
    setBusyAction('card');
    try {
      const res = await platformBridge.shareToFriends({
        mode: 'card',
        title: `${theme.name} · 测测你的本命精神动物`,
        text: buildShareContent(
          `我测出来是「${profile.name}型」精神动物，快点进来测测你是哪只小动物！`
        ),
      });
      setShareSheetOpen(false);
      onNotify(res.message);
    } finally {
      setBusyAction(null);
    }
  };

  const handleSaveToAlbum = async () => {
    if (busyAction) return;
    platformBridge.haptic('medium');
    setBusyAction('save');
    try {
      const dataUrl = await ensureCardPng();
      const res = await platformBridge.saveImageCard(dataUrl);
      setShareSheetOpen(false);
      onNotify(res.message);
      if (res.via === 'web-fallback') {
        setExportImgUrl(dataUrl);
      }
    } catch {
      onNotify('图片保存失败，请重试');
    } finally {
      setBusyAction(null);
    }
  };

  const handleSelectShareText = () => {
    platformBridge.haptic('light');
    const ok = platformBridge.selectElementText(shareCopyRef.current);
    onNotify(ok ? '已全选文案，点复制即可粘贴到小红书 ✨' : '请长按上方文案选中复制');
  };

  const handleSwitchTemplate = () => {
    platformBridge.haptic('light');
    setCopyIdx((prev) => (prev + 1) % profile.shareTemplates.length);
  };

  return (
    <main className="page-container">
      <header className="top-nav">
        <button
          type="button"
          id="btn-result-home"
          className="nav-back-btn"
          onClick={() => {
            platformBridge.haptic('light');
            onGoHome();
          }}
        >
          <IconBack size={15} />
          <span>首页</span>
        </button>
        <button
          type="button"
          id="btn-result-top-share"
          className="nav-pill-btn accent"
          onClick={() => {
            platformBridge.haptic('light');
            setShareSheetOpen(true);
          }}
        >
          <IconShare size={14} />
          <span>一键分享</span>
        </button>
      </header>

      {/* Main Collectible Atlas Card */}
      <section className="result-card" aria-label="专属精神动物档案卡">
        <div className="result-card-top">
          <span className="result-code">
            ✦ {theme.name} · {profile.code}
          </span>
          <RarityBadge rarity={profile.rarity} />
        </div>

        <div className="result-stage" style={{ backgroundColor: profile.bgColor }}>
          <div className="result-stage-pills">
            <span className="stage-pill" style={{ color: profile.themeColor }}>
              {profile.series}
            </span>
            <span className="stage-pill">灵魂契合度 {matchPercent}%</span>
          </div>

          <AnimalAvatar
            illustrationId={profile.illustrationId}
            alt={profile.name}
            size={186}
            floating
          />
        </div>

        <div className="result-headline">
          <h1>你是「{profile.name}型」精神动物</h1>
          <span className="result-en">{profile.englishName}</span>
        </div>

        <div className="result-tags">
          {profile.tags.map((tag) => (
            <span
              key={tag}
              className="result-tag"
              style={{
                backgroundColor: profile.bgColor,
                color: profile.themeColor,
              }}
            >
              # {tag}
            </span>
          ))}
        </div>

        <div className="result-quote-box">{profile.quote}</div>

        <p className="result-summary">{profile.summary}</p>
      </section>

      {/* One-Click Share & Publish Action Bar */}
      <div className="result-cta-stack" style={{ marginBottom: 16 }}>
        <button
          type="button"
          id="btn-publish-xhs-note"
          className="btn-primary"
          onClick={handlePublishNote}
          disabled={busyAction !== null}
        >
          <IconNote size={18} />
          <span>
            {busyAction === 'note'
              ? '正在生成 3:4 图鉴卡并唤起发布页…'
              : '一键发布小红书图文笔记'}
          </span>
        </button>

        <div className="home-secondary-row">
          <button
            type="button"
            id="btn-share-xhs-friend"
            className="btn-secondary"
            onClick={() => {
              platformBridge.haptic('light');
              setShareSheetOpen(true);
            }}
            disabled={busyAction !== null}
          >
            <IconFriends size={15} />
            <span>分享给小红书好友</span>
          </button>

          <button
            type="button"
            id="btn-save-share-card"
            className="btn-secondary"
            onClick={handleOpenPreviewModal}
            disabled={busyAction !== null}
          >
            <IconCard size={15} />
            <span>{busyAction === 'preview' ? '绘制中…' : '预览 / 保存图鉴卡'}</span>
          </button>
        </div>
      </div>

      {/* 6-Dimension Personality Bars */}
      <section className="section-card">
        <h2 className="section-heading">
          <span>六维灵魂属性</span>
          <span className="section-heading-sub">基于你的本次作答</span>
        </h2>
        <TraitBars scores={dimensionScores} accentColor={profile.themeColor} />
      </section>

      {/* Deep Personality Reading */}
      <section className="section-card">
        <h2 className="section-heading">
          <span>专属人格档案解读</span>
          <span className="section-heading-sub">{profile.code}</span>
        </h2>
        <div className="detail-list">
          <div className="detail-row">
            <span className="detail-label">社交模式</span>
            <p className="detail-text">{profile.socialStyle}</p>
          </div>
          <div className="detail-row">
            <span className="detail-label">恋爱模式</span>
            <p className="detail-text">{profile.loveStyle}</p>
          </div>
          <div className="detail-row">
            <span className="detail-label">能量恢复方式</span>
            <p className="detail-text">{profile.recoveryStyle}</p>
          </div>
          <div className="detail-row">
            <span className="detail-label">隐藏天赋</span>
            <p className="detail-text">{profile.talent}</p>
          </div>
          <div className="detail-row">
            <span className="detail-label">克星场景</span>
            <p className="detail-text">{profile.nemesis}</p>
          </div>
          <div className="detail-row">
            <span className="detail-label">你的发光点</span>
            <p className="detail-text">{profile.highlight}</p>
          </div>
        </div>
      </section>

      {/* Social Compatibility Hooks */}
      <section className="section-card">
        <h2 className="section-heading">
          <span>看看你和谁最合拍</span>
          <span className="section-heading-sub">点击邀请好友来测</span>
        </h2>
        <div className="match-grid">
          {[
            { role: '最合拍灵魂', item: bestAnimal },
            { role: '最佳互补', item: complementAnimal },
            { role: '最像闺蜜/搭子', item: bffAnimal },
          ].map(
            ({ role, item }) =>
              item && (
                <button
                  key={role}
                  type="button"
                  className="match-mini-card"
                  onClick={() => {
                    void handleShareCardToFriend();
                  }}
                >
                  <span className="match-role">{role}</span>
                  <AnimalAvatar
                    illustrationId={item.illustrationId}
                    alt={item.name}
                    size={68}
                  />
                  <span className="match-name">{item.name}</span>
                </button>
              )
          )}
        </div>
      </section>

      {/* One-Click Xiaohongshu Share Copy */}
      <section className="section-card">
        <h2 className="section-heading">
          <span>小红书晒图文案</span>
          <span className="section-heading-sub">
            模板 {(copyIdx % profile.shareTemplates.length) + 1}/{profile.shareTemplates.length}
          </span>
        </h2>
        <div ref={shareCopyRef} className="share-copy-box">
          {shareText}
        </div>
        <div className="share-copy-actions">
          <button
            type="button"
            id="btn-switch-copy"
            className="btn-chip"
            onClick={handleSwitchTemplate}
          >
            换一句文案
          </button>
          <button
            type="button"
            id="btn-copy-share-text"
            className="btn-chip accent"
            onClick={handleSelectShareText}
          >
            全选文案（长按复制）
          </button>
        </div>
      </section>

      {/* Bottom Actions */}
      <div className="result-cta-stack">
        <button
          type="button"
          id="btn-retake-quiz"
          className="btn-secondary"
          onClick={() => {
            platformBridge.haptic('light');
            onRetake();
          }}
        >
          再测一次
        </button>
      </div>

      <ShareSheetModal
        open={shareSheetOpen}
        profile={profile}
        matchPercent={matchPercent}
        busyAction={busyAction}
        onClose={() => setShareSheetOpen(false)}
        onPublishNote={handlePublishNote}
        onShareImageToFriend={handleShareImageToFriend}
        onShareCardToFriend={handleShareCardToFriend}
        onSaveToAlbum={handleSaveToAlbum}
      />

      <CardExportModal
        imageUrl={exportImgUrl}
        animalName={profile.name}
        noteTitle={noteTitle}
        shareText={shareText}
        onClose={() => setExportImgUrl(null)}
        onNotify={onNotify}
      />
    </main>
  );
}
