import { useState } from 'react';
import { IconBack } from '../components/Icons';
import type { QuizAnswerMap, ThemeConfig } from '../engine/types';
import { platformBridge } from '../platform/bridge';

interface QuizPageProps {
  theme: ThemeConfig;
  onExit: () => void;
  onComplete: (answers: QuizAnswerMap) => void;
}

export function QuizPage({ theme, onExit, onComplete }: QuizPageProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswerMap>({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  const total = theme.questions.length;
  const currentQuestion = theme.questions[step];
  const progressPercent = Math.round(((step + 1) / total) * 100);
  const selectedId = answers[currentQuestion.id];

  const handleSelect = (optionId: string) => {
    if (isTransitioning) return;
    platformBridge.haptic('light');

    const nextAnswers: QuizAnswerMap = {
      ...answers,
      [currentQuestion.id]: optionId,
    };
    setAnswers(nextAnswers);
    setIsTransitioning(true);

    window.setTimeout(() => {
      if (step < total - 1) {
        setStep((prev) => prev + 1);
        setIsTransitioning(false);
      } else {
        onComplete(nextAnswers);
      }
    }, 200);
  };

  const handleBack = () => {
    platformBridge.haptic('light');
    if (step > 0) {
      setStep((prev) => prev - 1);
      setIsTransitioning(false);
    } else {
      onExit();
    }
  };

  return (
    <main className="page-container">
      <header className="top-nav">
        <button
          type="button"
          id="btn-quiz-back"
          className="nav-back-btn"
          onClick={handleBack}
        >
          <IconBack size={15} />
          <span>{step === 0 ? '返回首页' : '上一题'}</span>
        </button>
        <span className="nav-brand">{theme.name}</span>
      </header>

      <section className="quiz-progress-wrap" aria-label="答题进度">
        <div className="quiz-progress-meta">
          <span className="quiz-step-text">
            第 {step + 1} / {total} 题
          </span>
          {currentQuestion.sceneTag && (
            <span className="quiz-scene-tag">{currentQuestion.sceneTag}</span>
          )}
        </div>
        <div className="quiz-progress-track">
          <div
            className="quiz-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      <section key={currentQuestion.id} className="quiz-card">
        <h1 className="quiz-question-title">{currentQuestion.title}</h1>

        <div className="quiz-options" role="radiogroup" aria-label={currentQuestion.title}>
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                id={`quiz-opt-${opt.id}`}
                role="radio"
                aria-checked={isSelected}
                className={`quiz-option-btn${isSelected ? ' selected' : ''}`}
                onClick={() => handleSelect(opt.id)}
              >
                <span className="quiz-option-badge">{opt.badge}</span>
                <span className="quiz-option-text">{opt.text}</span>
              </button>
            );
          })}
        </div>
      </section>

      <p className="quiz-footer-tip">凭第一直觉选择就好，答案没有对错 ✨</p>
    </main>
  );
}
