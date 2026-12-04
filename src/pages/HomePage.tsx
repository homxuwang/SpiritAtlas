import { IconShare, IconSparkle } from '../components/Icons';
import { buildShareContent } from '../config/share';
import type { StoredThemeState, ThemeConfig } from '../engine/types';
import { platformBridge } from '../platform/bridge';

interface HomePageProps {
  theme: ThemeConfig;
  storedState: StoredThemeState;
  onStartQuiz: () => void;
  onOpenLastResult: () => void;
  onNotify: (msg: string) => void;
}

export function HomePage({
  theme,
  storedState,
  onStartQuiz,
  onOpenLastResult,
  onNotify,
}: HomePageProps) {
  const lastProfile = storedState.lastResult
    ? theme.results.find((r) => r.id === storedState.lastResult?.profileId)
    : null;

  const handleShareMiniTool = async () => {
    platformBridge.haptic('light');
    const res = await platformBridge.shareToFriends({
      mode: 'card',
      title: `${theme.name} · ${theme.subtitle}`,
      text: buildShareContent(
        '30秒轻测试，解锁你的专属 Q 版精神动物与收藏卡～ #精神动物图鉴 #灵魂动物测试'
      ),
    });
    onNotify(res.message);
  };

  return (
    <main className="page-container">
      <header className="top-nav">
        <span className="nav-brand">✦ {theme.englishName}</span>
        <button
          type="button"
          id="btn-home-share"
          className="nav-pill-btn accent"
          onClick={handleShareMiniTool}
        >
          <IconShare size={14} />
          <span>分享好友</span>
        </button>
      </header>

      <section className="home-hero">
        <h1 className="home-title">{theme.subtitle}</h1>
        <p className="home-subtitle">{theme.tagline}</p>
      </section>

      <section className="showcase-card" aria-label="神秘灵魂档案">
        <div className="showcase-card-header">
          <span className="showcase-code">{theme.name} · NO.???</span>
          <span className="rarity-badge rarity-SSR">待解锁</span>
        </div>

        <div className="mystery-stage">
          <div className="mystery-orb" aria-hidden="true">
            <svg
              viewBox="0 0 180 180"
              width="156"
              height="156"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="mysteryHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE4C4" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FFE4C4" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="90" cy="92" r="76" fill="url(#mysteryHalo)" />
              {/* Cute mysterious silhouette ears + round chibi head */}
              <ellipse
                cx="60"
                cy="58"
                rx="14"
                ry="22"
                transform="rotate(-18 60 58)"
                fill="#F2DFCB"
                stroke="#C5A387"
                strokeWidth="3.5"
                strokeDasharray="6 5"
              />
              <ellipse
                cx="120"
                cy="58"
                rx="14"
                ry="22"
                transform="rotate(18 120 58)"
                fill="#F2DFCB"
                stroke="#C5A387"
                strokeWidth="3.5"
                strokeDasharray="6 5"
              />
              <ellipse
                cx="90"
                cy="98"
                rx="46"
                ry="40"
                fill="#FFFDF9"
                stroke="#C5A387"
                strokeWidth="3.8"
                strokeDasharray="7 5"
              />
              <text
                x="90"
                y="113"
                textAnchor="middle"
                fontSize="44"
                fontWeight="800"
                fill="#D97642"
              >
                ?
              </text>
              {/* Soft sparkles */}
              <path
                d="M34 46 L37 52 L43 55 L37 58 L34 64 L31 58 L25 55 L31 52 Z"
                fill="#F5B041"
              />
              <path
                d="M148 48 L150 53 L155 55 L150 57 L148 62 L146 57 L141 55 L146 53 Z"
                fill="#FF9EB5"
              />
              <circle cx="144" cy="128" r="4" fill="#89B4D8" opacity="0.75" />
              <circle cx="36" cy="126" r="3.5" fill="#F5B041" opacity="0.75" />
            </svg>
          </div>

          <div className="showcase-meta">
            <h2 className="showcase-name">你的本命小动物正在等待召唤</h2>
            <p className="showcase-quote">
              “完成测试后揭晓专属 Q 版形象、稀有度与灵魂档案”
            </p>
          </div>
        </div>
      </section>

      <section className="home-stats-row" aria-label="测试信息">
        <div className="home-stat-item">
          <span className="home-stat-value">{theme.questions.length} 题</span>
          <span className="home-stat-label">轻情景问答</span>
        </div>
        <div className="home-stat-item">
          <span className="home-stat-value">{theme.estimatedTime}</span>
          <span className="home-stat-label">直觉速测</span>
        </div>
        <div className="home-stat-item">
          <span className="home-stat-value">3:4</span>
          <span className="home-stat-label">高清收藏卡</span>
        </div>
      </section>

      <section className="home-actions">
        <button
          type="button"
          id="btn-start-quiz"
          className="btn-primary"
          onClick={() => {
            platformBridge.haptic('medium');
            onStartQuiz();
          }}
        >
          <IconSparkle size={16} />
          <span>开始测试 · 揭晓本命动物</span>
        </button>

        {lastProfile && (
          <button
            type="button"
            id="btn-last-result"
            className="btn-secondary"
            onClick={() => {
              platformBridge.haptic('light');
              onOpenLastResult();
            }}
          >
            查看上次解锁：{lastProfile.name}
          </button>
        )}
      </section>

      <footer className="home-footer-note">
        纯本地运算 · 无需联网 · 测试专属解锁
      </footer>
    </main>
  );
}
