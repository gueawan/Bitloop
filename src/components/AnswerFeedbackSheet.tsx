import React from 'react';
import { AlertCircle } from 'lucide-react';
import { AppLocale, BittyPersonality } from '../models/types';
import { getStrings } from '../l10n/strings';
import { BittyCompanion } from './BittyCompanion';

interface AnswerFeedbackSheetProps {
  isOpen: boolean;
  isCorrect: boolean;
  explanation: string;
  mistakeDiagnosis?: string;
  bittyReaction?: string;
  personality?: BittyPersonality;
  locale: AppLocale;
  onContinue: () => void;
}

/**
 * In-flow Lesson Bottom Feedback Panel (sits cleanly inside LessonScreen's
 * shrink-0 bottom flex dock so it NEVER overlaps quiz options or typing inputs).
 */
export const AnswerFeedbackSheet: React.FC<AnswerFeedbackSheetProps> = React.memo(({
  isOpen,
  isCorrect,
  explanation,
  mistakeDiagnosis,
  bittyReaction,
  personality = 'normal',
  locale,
  onContinue,
}) => {
  if (!isOpen) return null;

  const strings = getStrings(locale);

  return (
    <div
      data-testid="answer-feedback-sheet"
      className="animate-sheet-up flex w-full flex-col rounded-[20px] border p-4 sm:p-5"
      role="region"
      aria-live="assertive"
      aria-label={isCorrect ? strings.correctTitle : strings.incorrectTitle}
      style={{
        backgroundColor: isCorrect ? 'var(--app-success-bg)' : 'var(--app-error-bg)',
        borderColor: isCorrect ? 'var(--app-success-border)' : 'var(--app-error-border)',
      }}
    >
      <div className="max-h-[34dvh] overflow-y-auto overscroll-contain pr-0.5">
        <div className="flex items-start gap-3">
          <BittyCompanion
            mood={isCorrect ? 'happy' : 'diagnose'}
            personality={personality}
            size={44}
            label={isCorrect ? strings.bittyHappyLabel : strings.bittyDiagnoseLabel}
            className="mt-0.5 shrink-0"
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="var(--app-success)"
                    strokeWidth="2.2"
                    opacity="0.35"
                  />
                  <path
                    d="M7.5 12.5L10.6 15.5L16.5 9"
                    stroke="var(--app-success)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-check-draw"
                  />
                </svg>
              ) : (
                <AlertCircle
                  className="h-5 w-5 shrink-0"
                  style={{ color: 'var(--app-error)' }}
                  aria-hidden="true"
                />
              )}

              <h3
                className="text-base font-bold"
                style={{ color: isCorrect ? 'var(--app-success)' : 'var(--app-error)' }}
              >
                {isCorrect ? strings.correctTitle : strings.incorrectTitle}
              </h3>
            </div>

            {bittyReaction && (
              <p
                data-testid="feedback-bitty-reaction"
                className="mt-1 break-words text-xs font-bold leading-snug sm:text-sm"
                style={{ color: 'var(--app-text)' }}
              >
                {bittyReaction}
              </p>
            )}

            {!isCorrect && mistakeDiagnosis && (
              <div
                data-testid="mistake-diagnosis-box"
                className="mt-2 rounded-[12px] border px-3 py-2"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-error-border)',
                }}
              >
                <p
                  className="text-[11px] font-bold tracking-wide uppercase"
                  style={{ color: 'var(--app-error)' }}
                >
                  {strings.whyItFailed}
                </p>
                <p
                  className="mt-0.5 break-words text-xs leading-relaxed sm:text-sm"
                  style={{ color: 'var(--app-text)' }}
                >
                  {mistakeDiagnosis}
                </p>
              </div>
            )}

            <div className="mt-2">
              <p
                className="text-xs font-bold"
                style={{ color: 'var(--app-text)' }}
              >
                {strings.whyHeading}
              </p>
              <p
                className="mt-0.5 break-words text-xs leading-relaxed sm:text-sm"
                style={{ color: 'var(--app-text)' }}
              >
                {explanation}
              </p>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        data-testid="lesson-continue-btn"
        onClick={onContinue}
        className="tactile-btn mt-3.5 flex min-h-[48px] w-full shrink-0 items-center justify-center rounded-[14px] border px-4 text-sm font-bold cursor-pointer"
        style={{
          backgroundColor: isCorrect ? 'var(--app-success)' : 'var(--app-error)',
          color: isCorrect ? 'var(--app-on-success)' : 'var(--app-on-error)',
          borderColor: isCorrect ? 'var(--app-success-border)' : 'var(--app-error-border)',
        }}
      >
        {strings.continueBtn}
      </button>
    </div>
  );
});

AnswerFeedbackSheet.displayName = 'AnswerFeedbackSheet';
