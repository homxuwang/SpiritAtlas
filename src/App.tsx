import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Toast } from './components/Toast';
import { evaluateQuiz } from './engine/matcher';
import {
  DEFAULT_THEME_STATE,
  loadThemeStateAsync,
  saveThemeResultAsync,
} from './engine/storage';
import type { MatchOutput, QuizAnswerMap, StoredThemeState } from './engine/types';
import { AnalyzingPage } from './pages/AnalyzingPage';
import { HomePage } from './pages/HomePage';
import { QuizPage } from './pages/QuizPage';
import { ResultPage } from './pages/ResultPage';
import { DEFAULT_THEME_ID, getThemeById } from './themes/registry';

type RouteView = 'home' | 'quiz' | 'analyzing' | 'result';

export default function App() {
  const theme = useMemo(() => getThemeById(DEFAULT_THEME_ID), []);
  const [view, setView] = useState<RouteView>('home');
  const [storedState, setStoredState] = useState<StoredThemeState>(DEFAULT_THEME_STATE);
  const [matchResult, setMatchResult] = useState<MatchOutput | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    void loadThemeStateAsync(theme.id).then((loaded) => {
      if (active) setStoredState(loaded);
    });
    return () => {
      active = false;
    };
  }, [theme.id]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2400);
  }, []);

  const handleStartQuiz = useCallback(() => {
    setView('quiz');
    window.scrollTo(0, 0);
  }, []);

  const handleQuizComplete = useCallback(
    (answers: QuizAnswerMap) => {
      const evaluated = evaluateQuiz(theme, answers);
      setMatchResult(evaluated);
      setView('analyzing');
      window.scrollTo(0, 0);
      void saveThemeResultAsync(
        theme.id,
        storedState,
        evaluated.profile.id,
        evaluated.matchPercent,
        answers
      ).then((updated) => {
        setStoredState(updated);
      });
    },
    [theme, storedState]
  );

  const handleAnalyzingDone = useCallback(() => {
    setView('result');
    window.scrollTo(0, 0);
  }, []);

  const handleOpenLastResult = useCallback(() => {
    if (!storedState.lastResult) return;
    const reconstructed = evaluateQuiz(theme, storedState.lastResult.answers);
    setMatchResult(reconstructed);
    setView('result');
    window.scrollTo(0, 0);
  }, [storedState.lastResult, theme]);

  return (
    <div className="app-viewport">
      <div className="app-shell">
        {view === 'home' && (
          <HomePage
            theme={theme}
            storedState={storedState}
            onStartQuiz={handleStartQuiz}
            onOpenLastResult={handleOpenLastResult}
            onNotify={showToast}
          />
        )}

        {view === 'quiz' && (
          <QuizPage
            theme={theme}
            onExit={() => setView('home')}
            onComplete={handleQuizComplete}
          />
        )}

        {view === 'analyzing' && <AnalyzingPage onDone={handleAnalyzingDone} />}

        {view === 'result' && matchResult && (
          <ResultPage
            theme={theme}
            match={matchResult}
            onRetake={handleStartQuiz}
            onGoHome={() => setView('home')}
            onNotify={showToast}
          />
        )}
      </div>

      <Toast message={toastMsg} />
    </div>
  );
}
