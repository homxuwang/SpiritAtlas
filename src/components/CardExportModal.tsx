import { useState } from 'react';
import { IconFriends, IconNote, IconSave } from './Icons';
import { platformBridge } from '../platform/bridge';

interface CardExportModalProps {
  imageUrl: string | null;
  animalName: string;
  noteTitle: string;
  shareText: string;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function CardExportModal({
  imageUrl,
  animalName,
  noteTitle,
  shareText,
  onClose,
  onNotify,
}: CardExportModalProps) {
  const [busy, setBusy] = useState<'save' | 'note' | 'friend' | null>(null);

  if (!imageUrl) return null;

  const handleSave = async () => {
    if (busy) return;
    platformBridge.haptic('medium');
    setBusy('save');
    try {
      const res = await platformBridge.saveImageCard(imageUrl);
      onNotify(res.message);
    } finally {
      setBusy(null);
    }
  };

  const handlePublishNote = async () => {
    if (busy) return;
    platformBridge.haptic('medium');
    setBusy('note');
    try {
      const res = await platformBridge.postPhotoNote({
        title: noteTitle,
        content: shareText,
        imageDataUrl: imageUrl,
      });
      onNotify(res.message);
    } finally {
      setBusy(null);
    }
  };

  const handleShareFriend = async () => {
    if (busy) return;
    platformBridge.haptic('light');
    setBusy('friend');
    try {
      const res = await platformBridge.shareToFriends({
        mode: 'image',
        title: noteTitle,
        text: shareText,
        imageDataUrl: imageUrl,
      });
      onNotify(res.message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="高清图鉴卡预览"
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">专属 3:4 小红书图鉴卡</h2>
          <button
            type="button"
            id="btn-close-export-modal"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="关闭预览"
          >
            ×
          </button>
        </div>

        <div className="export-preview-frame">
          <img src={imageUrl} alt={`${animalName} 专属精神动物图鉴卡`} />
        </div>

        <p className="export-hint">
          小红书 App 内支持一键保存相册 · 1080×1440 黄金 3:4 竖屏
        </p>

        <div className="result-cta-stack">
          <button
            type="button"
            id="btn-xhs-publish-note"
            className="btn-primary"
            onClick={handlePublishNote}
            disabled={busy !== null}
          >
            <IconNote size={17} />
            <span>{busy === 'note' ? '正在唤起小红书发布页…' : '一键发布小红书图文'}</span>
          </button>

          <div className="home-secondary-row">
            <button
              type="button"
              id="btn-modal-share-friend"
              className="btn-secondary"
              onClick={handleShareFriend}
              disabled={busy !== null}
            >
              <IconFriends size={15} />
              <span>{busy === 'friend' ? '分享中…' : '发给好友'}</span>
            </button>

            <button
              type="button"
              id="btn-download-card-png"
              className="btn-secondary"
              onClick={handleSave}
              disabled={busy !== null}
            >
              <IconSave size={15} />
              <span>{busy === 'save' ? '保存中…' : '保存到相册'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
