import { useEffect, useState } from 'react';

interface AnalyzingPageProps {
  onDone: () => void;
}

const MESSAGES = [
  '正在读取你的六维人格信号…',
  '正在感应与你同频的灵魂气息…',
  '你的本命小动物正在跑来！',
];

export function AnalyzingPage({ onDone }: AnalyzingPageProps) {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const msgTimer = window.setInterval(() => {
      setMsgIdx((prev) => Math.min(prev + 1, MESSAGES.length - 1));
    }, 420);

    const finishTimer = window.setTimeout(() => {
      onDone();
    }, 1250);

    return () => {
      window.clearInterval(msgTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onDone]);

  return (
    <main className="page-container">
      <div className="analyzing-wrap">
        <div className="analyzing-orb" aria-hidden="true">
          <svg
            viewBox="0 0 120 120"
            width="92"
            height="92"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M60 16 L67 45 L96 52 L67 59 L60 88 L53 59 L24 52 L53 45 Z"
              fill="#D97642"
            />
            <path
              d="M92 18 L95 27 L104 30 L95 33 L92 42 L89 33 L80 30 L89 27 Z"
              fill="#F5B041"
            />
            <circle cx="30" cy="86" r="6" fill="#FF9EB5" />
            <circle cx="88" cy="88" r="4.5" fill="#89B4D8" />
          </svg>
        </div>
        <h1 className="analyzing-title">正在召唤你的灵魂小动物</h1>
        <p className="analyzing-sub">{MESSAGES[msgIdx]}</p>
      </div>
    </main>
  );
}
