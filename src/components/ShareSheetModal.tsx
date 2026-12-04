import { AnimalAvatar } from './AnimalAvatar';
import { RarityBadge } from './RarityBadge';
import type { ResultProfile } from '../engine/types';

interface ShareSheetModalProps {
  open: boolean;
  profile: ResultProfile;
  matchPercent: number;
  busyAction: string | null;
  onClose: () => void;
  onPublishNote: () => void;
  onShareImageToFriend: () => void;
  onShareCardToFriend: () => void;
  onSaveToAlbum: () => void;
}

export function ShareSheetModal({
  open,
  profile,
  matchPercent,
  busyAction,
  onClose,
  onPublishNote,
  onShareImageToFriend,
  onShareCardToFriend,
  onSaveToAlbum,
}: ShareSheetModalProps) {
  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="一键分享面板"
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">一键分享我的灵魂动物</h2>
          <button
            type="button"
            id="btn-close-share-sheet"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="关闭分享面板"
          >
            ×
          </button>
        </div>

        <div className="share-sheet-preview" style={{ backgroundColor: profile.bgColor }}>
          <AnimalAvatar
            illustrationId={profile.illustrationId}
            alt={profile.name}
            size={74}
          />
          <div className="share-sheet-meta">
            <div className="share-sheet-title-row">
              <strong>「{profile.name}型」精神动物</strong>
              <RarityBadge rarity={profile.rarity} />
            </div>
            <span className="share-sheet-sub">
              {profile.code} · {profile.series} · 契合度 {matchPercent}%
            </span>
          </div>
        </div>

        <div className="share-action-list">
          <button
            type="button"
            id="btn-sheet-publish-note"
            className="share-action-item primary"
            onClick={onPublishNote}
            disabled={busyAction !== null}
          >
            <span className="share-action-icon" aria-hidden="true">📝</span>
            <span className="share-action-body">
              <span className="share-action-name">
                {busyAction === 'note' ? '正在准备图文笔记…' : '一键发布小红书图文笔记'}
              </span>
              <span className="share-action-desc">
                自动带入专属图鉴卡与晒图文案
              </span>
            </span>
            <span className="share-action-arrow" aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            id="btn-sheet-share-image"
            className="share-action-item"
            onClick={onShareImageToFriend}
            disabled={busyAction !== null}
          >
            <span className="share-action-icon" aria-hidden="true">🖼️</span>
            <span className="share-action-body">
              <span className="share-action-name">
                {busyAction === 'image' ? '正在准备分享…' : '发结果图鉴卡给小红书好友'}
              </span>
              <span className="share-action-desc">
                把你的 Q 版动物档案图发给好友看看
              </span>
            </span>
            <span className="share-action-arrow" aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            id="btn-sheet-share-card"
            className="share-action-item"
            onClick={onShareCardToFriend}
            disabled={busyAction !== null}
          >
            <span className="share-action-icon" aria-hidden="true">🎴</span>
            <span className="share-action-body">
              <span className="share-action-name">
                {busyAction === 'card' ? '正在准备分享…' : '邀请好友一起来测'}
              </span>
              <span className="share-action-desc">
                好友点开就能 30 秒测出 TA 的精神动物
              </span>
            </span>
            <span className="share-action-arrow" aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            id="btn-sheet-save-album"
            className="share-action-item"
            onClick={onSaveToAlbum}
            disabled={busyAction !== null}
          >
            <span className="share-action-icon" aria-hidden="true">💾</span>
            <span className="share-action-body">
              <span className="share-action-name">
                {busyAction === 'save' ? '正在保存图鉴卡…' : '保存高清图鉴卡到相册'}
              </span>
              <span className="share-action-desc">
                高清竖屏图鉴卡，发笔记或当壁纸都好看
              </span>
            </span>
            <span className="share-action-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
