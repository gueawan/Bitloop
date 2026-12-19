import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  BookOpen,
  Check,
  CheckSquare,
  Coins,
  Flame,
  Heart,
  Lightbulb,
  ShieldCheck,
  Square,
  Star,
  Terminal,
  X,
} from 'lucide-react';
import {
  ArrangeBlocksQuestion,
  BugHunterQuestion,
  CheatSheet,
  FillBlankQuestion,
  Lesson,
  MatchPairsQuestion,
  MultiSelectQuestion,
  PredictOutputQuestion,
  TrueFalseQuestion,
  TypeCodeQuestion,
  Unit,
  UserProgress,
} from '../models/types';
import { getCodeFontPx, getStrings, pickText } from '../l10n/strings';
import {
  calculateLessonReward,
  calculateStarsFromAccuracy,
  ComboMilestone,
  computeHeartsAfterAnswer,
  computeNextCombo,
  computeStage2VisualAssist,
  evaluateComboMilestone,
  evaluateQuestionAnswer,
  getLessonPartQuestions,
  getLessonTotalParts,
  getMistakeDiagnosis,
  requestHintProgression,
} from '../utils/lessonEngine';
import { pickNextBittyLine } from '../utils/bittyDialogue';
import {
  triggerComboMilestoneFeedback,
  triggerCompleteFeedback,
  triggerCorrectFeedback,
  triggerHintRevealFeedback,
  triggerIncorrectFeedback,
  triggerStarPopFeedback,
  triggerTapFeedback,
} from '../services/audioHapticService';
import {
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  stopBittyVoice,
} from '../services/bittyVoice';
import { CodeBlockChip } from '../components/CodeBlockChip';
import { AnswerFeedbackSheet } from '../components/AnswerFeedbackSheet';
import { LiveHtmlPreview } from '../components/LiveHtmlPreview';
import { BittyCompanion } from '../components/BittyCompanion';

const DEFAULT_SYMBOL_CHIPS = ['()', '{}', ':', ';', '""', '='];
const GO_SYMBOL_CHIPS = [':=', '()', '{}', '""', '<-', '='];

function isReducedMotionActive(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return true;
  if (document.documentElement.getAttribute('data-reduce-motion') === 'true') return true;
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function runFlipFlight(
  el: HTMLElement | null | undefined,
  fromRect: DOMRect,
  durationMs = 220
): void {
  if (!el || isReducedMotionActive() || typeof el.animate !== 'function') return;
  const toRect = el.getBoundingClientRect();
  if (toRect.width <= 0 || toRect.height <= 0) return;
  const dx = fromRect.left - toRect.left;
  const dy = fromRect.top - toRect.top;
  if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
  const sx = Math.max(0.55, Math.min(1.5, fromRect.width / toRect.width));
  const sy = Math.max(0.55, Math.min(1.5, fromRect.height / toRect.height));
  el.getAnimations?.().forEach((anim) => anim.cancel());
  el.animate(
    [
      {
        transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
      },
      {
        transform: 'translate3d(0, 0, 0) scale(1, 1)',
      },
    ],
    {
      duration: durationMs,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    }
  );
}

interface LessonScreenProps {
  unit: Unit;
  lesson: Lesson;
  partNumber?: number;
  progress: UserProgress;
  isRefillMode: boolean;
  onConsumeClue: () => void;
  onCluesDepleted: () => void;
  onHeartsDepleted: () => void;
  onOpenPointShop?: () => void;
  onUpdateHearts: (nextHearts: number) => void;
  onOpenCheatSheet: (cheatSheet: CheatSheet) => void;
  onCompleteLesson: (result: {
    lessonId: string;
    partNumber: number;
    totalParts: number;
    xpEarned: number;
    pointsEarned: number;
    starsEarned: 1 | 2 | 3;
    accuracyPercent: number;
    usedAnyClue: boolean;
    sandboxRuns: number;
    bestCombo: number;
    isRefillMode: boolean;
  }) => void;
  onStartNextPart?: (nextPartNumber: number) => void;
  onExit: () => void;
}

interface PlacedBlock {
  bankIndex: number;
  token: string;
  locked?: boolean;
}

export const LessonScreen: React.FC<LessonScreenProps> = ({
  unit,
  lesson,
  partNumber = 1,
  progress,
  isRefillMode,
  onConsumeClue,
  onCluesDepleted,
  onHeartsDepleted,
  onOpenPointShop,
  onUpdateHearts,
  onOpenCheatSheet,
  onCompleteLesson,
  onStartNextPart,
  onExit,
}) => {
  const locale = progress.settings.locale;
  const strings = getStrings(locale);
  const codePx = getCodeFontPx(progress.settings.codeFontSize);
  const soundOn = progress.settings.soundEnabled;
  const hapticsOn = progress.settings.hapticsEnabled;
  const bittyVoiceOn =
    (progress.settings.bittyVoiceEnabled ?? true) && isBittyVoiceSupportedForLocale(locale);
  const sfxVolume = progress.settings.sfxVolume ?? 70;
  const motivationalOn = progress.settings.motivationalMessagesEnabled;
  const bittyPersonality = progress.settings.bittyPersonality ?? 'normal';
  const learnerName =
    progress.profile?.displayName?.trim() || strings.motivationalFallbackName;

  useEffect(() => {
    return () => {
      stopBittyVoice();
    };
  }, []);

  const totalParts = useMemo(() => getLessonTotalParts(lesson), [lesson]);
  const activePartNumber = Math.max(1, Math.min(totalParts, partNumber));
  const sessionQuestions = useMemo(
    () => getLessonPartQuestions(lesson, activePartNumber),
    [lesson, activePartNumber]
  );

  const [questionIndex, setQuestionIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [comboBonusXp, setComboBonusXp] = useState(0);
  const [comboBonusPoints, setComboBonusPoints] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState<ComboMilestone | null>(null);
  const [motivationalBanner, setMotivationalBanner] = useState<string | null>(null);
  const [hadRecentMistake, setHadRecentMistake] = useState(false);
  const [shownMilestones, setShownMilestones] = useState<{
    p30: boolean;
    half: boolean;
    p60: boolean;
    final: boolean;
  }>({ p30: false, half: false, p60: false, final: false });
  const [hintStage, setHintStage] = useState<0 | 1 | 2>(0);
  const [hintNotice, setHintNotice] = useState<string | null>(null);
  const [hintBittyLine, setHintBittyLine] = useState<string>('');
  const starTimersRef = useRef<number[]>([]);
  const usedAnyClueRef = useRef<boolean>(false);
  const sandboxRunsRef = useRef<number>(0);

  // Per-question answer states
  const [placedBlocks, setPlacedBlocks] = useState<PlacedBlock[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedLineIndex, setSelectedLineIndex] = useState<number | null>(null);
  const [selectedLeftPairId, setSelectedLeftPairId] = useState<string | null>(null);
  const [selectedRightPairId, setSelectedRightPairId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [matchMismatch, setMatchMismatch] = useState(false);
  const [justMatchedPairId, setJustMatchedPairId] = useState<string | null>(null);
  const [mismatchPair, setMismatchPair] = useState<{ leftId: string; rightId: string } | null>(null);
  const [heartPulseTick, setHeartPulseTick] = useState(0);
  const [typedCode, setTypedCode] = useState('');
  const [selectedMultiIds, setSelectedMultiIds] = useState<string[]>([]);
  const [booleanChoice, setBooleanChoice] = useState<boolean | null>(null);
  const codeInputRef = useRef<HTMLInputElement | null>(null);
  const caretRafRef = useRef<number | null>(null);
  const questionStageRef = useRef<HTMLDivElement | null>(null);

  // Native FLIP flight refs for arrange_blocks & fill_blank (zero library bloat)
  const bankBlockRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const placedBlockRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const pendingBlockFlipRef = useRef<{
    kind: 'to-tray' | 'to-bank';
    bankIndex: number;
    fromRect: DOMRect;
  } | null>(null);
  const siblingPlacedRectsRef = useRef<Map<number, DOMRect>>(new Map());

  const fillBlankSlotRef = useRef<HTMLButtonElement | null>(null);
  const fillOptionRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const pendingFillFlipRef = useRef<{
    kind: 'to-blank' | 'to-bank';
    option: string;
    fromRect: DOMRect;
  } | null>(null);

  const matchAnimTimerRef = useRef<number | null>(null);
  const mismatchAnimTimerRef = useRef<number | null>(null);

  // Feedback & modal states
  const [feedback, setFeedback] = useState<{
    open: boolean;
    isCorrect: boolean;
    explanation: string;
    mistakeDiagnosis?: string;
    bittyReaction?: string;
  }>({ open: false, isCorrect: false, explanation: '' });
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [completedSummary, setCompletedSummary] = useState<{
    xpEarned: number;
    comboBonusXp: number;
    pointsEarned: number;
    comboBonusPoints: number;
    accuracyPercent: number;
    bestCombo: number;
    starsEarned: 1 | 2 | 3;
    completedWholeLesson: boolean;
    nextPartNumber: number | null;
    victoryLine: string;
  } | null>(null);

  const currentQuestion = sessionQuestions[questionIndex];
  const totalQuestions = sessionQuestions.length;

  useEffect(() => {
    return () => {
      if (matchAnimTimerRef.current !== null) {
        window.clearTimeout(matchAnimTimerRef.current);
      }
      if (mismatchAnimTimerRef.current !== null) {
        window.clearTimeout(mismatchAnimTimerRef.current);
      }
      for (const timerId of starTimersRef.current) {
        window.clearTimeout(timerId);
      }
      starTimersRef.current = [];
    };
  }, []);

  useEffect(() => {
    questionStageRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [questionIndex]);

  // Execute FLIP block flight for arrange_blocks immediately after DOM commit
  useLayoutEffect(() => {
    const pending = pendingBlockFlipRef.current;
    const prevSiblings = siblingPlacedRectsRef.current;
    pendingBlockFlipRef.current = null;
    siblingPlacedRectsRef.current = new Map();

    if (isReducedMotionActive()) return;

    if (pending) {
      const destEl =
        pending.kind === 'to-tray'
          ? placedBlockRefs.current.get(pending.bankIndex)
          : bankBlockRefs.current.get(pending.bankIndex);
      runFlipFlight(destEl, pending.fromRect, 220);
    }

    if (prevSiblings.size > 0) {
      prevSiblings.forEach((oldRect, bankIdx) => {
        if (pending && pending.kind === 'to-tray' && pending.bankIndex === bankIdx) return;
        const el = placedBlockRefs.current.get(bankIdx);
        runFlipFlight(el, oldRect, 180);
      });
    }
  }, [placedBlocks]);

  // Execute FLIP block flight for fill_blank immediately after DOM commit
  useLayoutEffect(() => {
    const pending = pendingFillFlipRef.current;
    pendingFillFlipRef.current = null;
    if (!pending || isReducedMotionActive()) return;

    const destEl =
      pending.kind === 'to-blank'
        ? fillBlankSlotRef.current
        : fillOptionRefs.current.get(pending.option);
    runFlipFlight(destEl, pending.fromRect, 220);
  }, [selectedOption]);

  // Deterministic derangement for match_pairs so no left/right item aligns on the same row
  const orderedRightPairs = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== 'match_pairs') return [];
    const copy = [...currentQuestion.pairs];
    if (copy.length >= 2) {
      const shift = Math.max(1, Math.floor(copy.length / 2));
      return [...copy.slice(shift), ...copy.slice(0, shift)];
    }
    return copy;
  }, [currentQuestion]);

  // Stage 2 visual assist derived data
  const stage2Assist = useMemo(() => {
    if (hintStage < 2 || !currentQuestion) return null;
    return computeStage2VisualAssist(currentQuestion, matchedPairIds);
  }, [hintStage, currentQuestion, matchedPairIds]);

  // Escape closes exit confirmation modal; Android hardware Back opens exit confirmation cleanly
  useEffect(() => {
    const onNativeLessonBack = () => {
      if (completedSummary) {
        onExit();
        return;
      }
      setShowExitConfirm((open) => !open);
    };
    window.addEventListener('bitloop:lesson-back', onNativeLessonBack);
    return () => window.removeEventListener('bitloop:lesson-back', onNativeLessonBack);
  }, [completedSummary, onExit]);

  useEffect(() => {
    if (!showExitConfirm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowExitConfirm(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showExitConfirm]);

  // Cancel any pending caret rAF on unmount
  useEffect(() => {
    return () => {
      if (caretRafRef.current !== null) {
        window.cancelAnimationFrame(caretRafRef.current);
        caretRafRef.current = null;
      }
    };
  }, []);

  // Sandboxed live HTML/CSS preview for web course questions
  const resolvedLivePreviewHtml = useMemo(() => {
    if (!currentQuestion?.livePreviewHtml) return null;
    if (!currentQuestion.livePreviewHtml.includes('{{USER_CODE}}')) {
      return currentQuestion.livePreviewHtml;
    }
    const assembled =
      currentQuestion.type === 'arrange_blocks'
        ? placedBlocks.map((p) => p.token).join(' ')
        : currentQuestion.type === 'fill_blank'
        ? selectedOption ?? ''
        : currentQuestion.type === 'type_code'
        ? typedCode
        : '';
    return currentQuestion.livePreviewHtml.replace('{{USER_CODE}}', assembled);
  }, [currentQuestion, placedBlocks, selectedOption, typedCode]);

  const resetQuestionState = (keepMotivational = false) => {
    setHintStage(0);
    setHintNotice(null);
    setActiveMilestone(null);
    if (!keepMotivational) {
      setMotivationalBanner(null);
    }
    setPlacedBlocks([]);
    setSelectedOption(null);
    setSelectedLineIndex(null);
    setSelectedLeftPairId(null);
    setSelectedRightPairId(null);
    setMatchedPairIds([]);
    setMatchMismatch(false);
    setJustMatchedPairId(null);
    setMismatchPair(null);
    pendingBlockFlipRef.current = null;
    siblingPlacedRectsRef.current = new Map();
    pendingFillFlipRef.current = null;
    setTypedCode('');
    setSelectedMultiIds([]);
    setBooleanChoice(null);
    setFeedback({ open: false, isCorrect: false, explanation: '' });
  };

  const handleRequestHint = () => {
    if (feedback.open || !currentQuestion) return;

    const outcome = requestHintProgression(hintStage, progress.clues);
    if (!outcome.allowed) {
      triggerTapFeedback(soundOn, hapticsOn);
      if (outcome.reason === 'out_of_clues') {
        onCluesDepleted();
      } else {
        setHintNotice(strings.hintAlreadyMax);
      }
      return;
    }

    triggerHintRevealFeedback(soundOn, hapticsOn);
    if (bittyVoiceOn) {
      playBittyVoice('lesson_hint', {
        locale,
        personality: bittyPersonality,
        enabled: true,
        volumePercent: sfxVolume,
      });
    }
    setHintStage(outcome.nextStage);
    if (outcome.nextStage === 1) {
      setHintBittyLine(pickNextBittyLine(bittyPersonality, 'hint', locale, learnerName));
    }
    usedAnyClueRef.current = true;
    onConsumeClue();

    if (outcome.nextStage === 2) {
      setHintNotice(strings.hintStage2Applied);
      // For arrange_blocks, automatically lock the first correct block into slot 0
      if (currentQuestion.type === 'arrange_blocks') {
        const firstToken = currentQuestion.correctOrder[0];
        const bankIdx = currentQuestion.blocks.findIndex((b) => b === firstToken);
        if (bankIdx !== -1) {
          setPlacedBlocks((prev) => {
            const withoutBank = prev.filter((p) => p.bankIndex !== bankIdx);
            return [{ bankIndex: bankIdx, token: firstToken, locked: true }, ...withoutBank];
          });
        }
      }
      // For fill_blank & predict_output, clear selection if it was eliminated
      if (
        currentQuestion.type === 'fill_blank' ||
        currentQuestion.type === 'predict_output'
      ) {
        const assist = computeStage2VisualAssist(currentQuestion);
        if (selectedOption && assist.eliminatedOptions?.includes(selectedOption)) {
          setSelectedOption(null);
        }
      }
      // For bug_hunter, clear selection if it was eliminated
      if (currentQuestion.type === 'bug_hunter') {
        const assist = computeStage2VisualAssist(currentQuestion);
        if (
          selectedLineIndex !== null &&
          assist.eliminatedLineIndices?.includes(selectedLineIndex)
        ) {
          setSelectedLineIndex(null);
        }
      }
      // For type_code, prefill starter snippet if input is still empty
      if (currentQuestion.type === 'type_code') {
        const assist = computeStage2VisualAssist(currentQuestion);
        if (assist.typedCodeStarter && typedCode.trim().length === 0) {
          setTypedCode(assist.typedCodeStarter);
        }
      }
    } else {
      setHintNotice(null);
    }
  };

  const handleInsertHelperChip = (chip: string, chipEl?: HTMLButtonElement | null) => {
    if (feedback.open) return;
    triggerTapFeedback(soundOn, hapticsOn);
    if (chipEl && !isReducedMotionActive() && typeof chipEl.animate === 'function') {
      chipEl.getAnimations?.().forEach((anim) => anim.cancel());
      chipEl.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(0.9)' },
          { transform: 'scale(1.07)' },
          { transform: 'scale(1)' },
        ],
        { duration: 200, easing: 'cubic-bezier(0.22, 1.3, 0.36, 1)' }
      );
    }
    const inputEl = codeInputRef.current;
    if (!inputEl) {
      setTypedCode((prev) => prev + chip);
      return;
    }
    const start = inputEl.selectionStart ?? typedCode.length;
    const end = inputEl.selectionEnd ?? typedCode.length;
    const nextValue = typedCode.slice(0, start) + chip + typedCode.slice(end);
    setTypedCode(nextValue);

    const isPaired = chip === '()' || chip === '{}' || chip === '""' || chip === "''" || chip === '[]' || chip === '<>';
    const nextCaret = isPaired ? start + 1 : start + chip.length;
    if (caretRafRef.current !== null) {
      window.cancelAnimationFrame(caretRafRef.current);
    }
    caretRafRef.current = window.requestAnimationFrame(() => {
      caretRafRef.current = null;
      if (!inputEl.isConnected) return;
      inputEl.focus();
      inputEl.setSelectionRange(nextCaret, nextCaret);
    });
  };

  const handleToggleMultiSelect = (optionId: string) => {
    if (feedback.open) return;
    triggerTapFeedback(soundOn, hapticsOn);
    setSelectedMultiIds((prev) =>
      prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId]
    );
  };

  const capturePlacedSiblingRects = () => {
    const map = new Map<number, DOMRect>();
    placedBlockRefs.current.forEach((el, idx) => {
      if (el.isConnected) {
        map.set(idx, el.getBoundingClientRect());
      }
    });
    siblingPlacedRectsRef.current = map;
  };

  const handlePlaceBlock = (bankIndex: number, token: string) => {
    if (feedback.open) return;
    triggerTapFeedback(soundOn, hapticsOn);
    const sourceEl = bankBlockRefs.current.get(bankIndex);
    if (sourceEl && !isReducedMotionActive()) {
      capturePlacedSiblingRects();
      pendingBlockFlipRef.current = {
        kind: 'to-tray',
        bankIndex,
        fromRect: sourceEl.getBoundingClientRect(),
      };
    }
    setPlacedBlocks((prev) =>
      prev.some((p) => p.bankIndex === bankIndex)
        ? prev
        : [...prev, { bankIndex, token }]
    );
  };

  const handleRemoveBlock = (placedIdx: number) => {
    if (feedback.open) return;
    const item = placedBlocks[placedIdx];
    if (!item || item.locked) return;
    triggerTapFeedback(soundOn, hapticsOn);
    const sourceEl = placedBlockRefs.current.get(item.bankIndex);
    if (sourceEl && !isReducedMotionActive()) {
      capturePlacedSiblingRects();
      pendingBlockFlipRef.current = {
        kind: 'to-bank',
        bankIndex: item.bankIndex,
        fromRect: sourceEl.getBoundingClientRect(),
      };
    }
    setPlacedBlocks((prev) => prev.filter((_, idx) => idx !== placedIdx));
  };

  const handleSelectFillOption = (opt: string) => {
    if (feedback.open) return;
    triggerTapFeedback(soundOn, hapticsOn);
    const sourceEl = fillOptionRefs.current.get(opt);
    if (sourceEl && !isReducedMotionActive()) {
      pendingFillFlipRef.current = {
        kind: 'to-blank',
        option: opt,
        fromRect: sourceEl.getBoundingClientRect(),
      };
    }
    setSelectedOption(opt);
  };

  const handleClearFillBlank = () => {
    if (feedback.open || !selectedOption) return;
    triggerTapFeedback(soundOn, hapticsOn);
    const slotEl = fillBlankSlotRef.current;
    if (slotEl && !isReducedMotionActive()) {
      pendingFillFlipRef.current = {
        kind: 'to-bank',
        option: selectedOption,
        fromRect: slotEl.getBoundingClientRect(),
      };
    }
    setSelectedOption(null);
  };

  const handlePairPick = (side: 'left' | 'right', pairId: string) => {
    if (feedback.open || matchedPairIds.includes(pairId)) return;
    triggerTapFeedback(soundOn, hapticsOn);
    setMatchMismatch(false);
    setMismatchPair(null);

    const nextLeft = side === 'left' ? pairId : selectedLeftPairId;
    const nextRight = side === 'right' ? pairId : selectedRightPairId;

    if (side === 'left') setSelectedLeftPairId(pairId);
    if (side === 'right') setSelectedRightPairId(pairId);

    if (nextLeft && nextRight) {
      if (nextLeft === nextRight) {
        triggerCorrectFeedback(soundOn, hapticsOn);
        setMatchedPairIds((prev) => [...prev, nextLeft]);
        setJustMatchedPairId(nextLeft);
        if (matchAnimTimerRef.current !== null) {
          window.clearTimeout(matchAnimTimerRef.current);
        }
        matchAnimTimerRef.current = window.setTimeout(() => {
          setJustMatchedPairId((cur) => (cur === nextLeft ? null : cur));
        }, 320);
        setSelectedLeftPairId(null);
        setSelectedRightPairId(null);
      } else {
        triggerIncorrectFeedback(soundOn, hapticsOn);
        setMatchMismatch(true);
        setMismatchPair({ leftId: nextLeft, rightId: nextRight });
        if (mismatchAnimTimerRef.current !== null) {
          window.clearTimeout(mismatchAnimTimerRef.current);
        }
        mismatchAnimTimerRef.current = window.setTimeout(() => {
          setMismatchPair(null);
        }, 300);
        setSelectedLeftPairId(null);
        setSelectedRightPairId(null);
      }
    }
  };

  const canCheckAnswer = (() => {
    if (!currentQuestion || feedback.open) return false;
    switch (currentQuestion.type) {
      case 'arrange_blocks':
        return placedBlocks.length > 0;
      case 'fill_blank':
      case 'predict_output':
        return selectedOption !== null;
      case 'bug_hunter':
        return selectedLineIndex !== null;
      case 'match_pairs':
        return matchedPairIds.length === currentQuestion.pairs.length;
      case 'type_code':
        return typedCode.trim().length > 0;
      case 'multi_select':
        return selectedMultiIds.length > 0;
      case 'true_false':
        return booleanChoice !== null;
    }
  })();

  const handleCheckAnswer = () => {
    if (!currentQuestion || !canCheckAnswer) return;

    if (currentQuestion.type === 'type_code') {
      sandboxRunsRef.current += 1;
    }

    const isCorrect = evaluateQuestionAnswer(currentQuestion, {
      arrangedBlocks: placedBlocks.map((p) => p.token),
      selectedOption,
      selectedLineIndex,
      matchedPairIds,
      typedCode,
      selectedOptionIds: selectedMultiIds,
      booleanChoice,
    });

    const nextCombo = computeNextCombo(combo, isCorrect);
    setCombo(nextCombo);
    if (nextCombo > bestCombo) {
      setBestCombo(nextCombo);
    }

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      const milestone = evaluateComboMilestone(
        nextCombo,
        questionIndex + 1 === totalQuestions,
        totalQuestions,
        isRefillMode
      );
      if (milestone) {
        setActiveMilestone(milestone);
        setComboBonusXp((prev) => prev + milestone.bonusXp);
        setComboBonusPoints((prev) => prev + milestone.bonusPoints);
        triggerComboMilestoneFeedback(soundOn, hapticsOn);
        if (bittyVoiceOn) {
          playBittyVoice('lesson_combo', {
            locale,
            personality: bittyPersonality,
            enabled: true,
            volumePercent: sfxVolume,
          });
        }
      } else {
        setActiveMilestone(null);
        triggerCorrectFeedback(soundOn, hapticsOn);
        if (bittyVoiceOn) {
          playBittyVoice('lesson_correct', {
            locale,
            personality: bittyPersonality,
            enabled: true,
            volumePercent: sfxVolume,
          });
        }
      }

      if (motivationalOn) {
        if (nextCombo === 5) {
          setMotivationalBanner(
            pickNextBittyLine(bittyPersonality, 'combo5', locale, learnerName)
          );
        } else if (nextCombo === 3) {
          setMotivationalBanner(
            pickNextBittyLine(bittyPersonality, 'combo3', locale, learnerName)
          );
        } else if (hadRecentMistake) {
          setMotivationalBanner(
            pickNextBittyLine(bittyPersonality, 'recovery', locale, learnerName)
          );
        }
      }
      setHadRecentMistake(false);
    } else {
      setActiveMilestone(null);
      setHadRecentMistake(true);
      triggerIncorrectFeedback(soundOn, hapticsOn);
      const nextHearts = computeHeartsAfterAnswer(progress.hearts, false, isRefillMode);
      if (nextHearts !== progress.hearts) {
        setHeartPulseTick((n) => n + 1);
        onUpdateHearts(nextHearts);
      }
      if (bittyVoiceOn) {
        playBittyVoice(
          !isRefillMode && nextHearts === 1 ? 'lesson_low_hearts' : 'lesson_wrong',
          { locale, personality: bittyPersonality, enabled: true, volumePercent: sfxVolume }
        );
      }
      if (motivationalOn) {
        if (!isRefillMode && nextHearts === 1) {
          setMotivationalBanner(
            pickNextBittyLine(bittyPersonality, 'lowHearts', locale, learnerName)
          );
        } else {
          setMotivationalBanner(
            pickNextBittyLine(bittyPersonality, 'wrong', locale, learnerName)
          );
        }
      }
    }

    const bittyReaction = pickNextBittyLine(
      bittyPersonality,
      isCorrect ? 'correct' : 'wrong',
      locale,
      learnerName
    );

    setFeedback({
      open: true,
      isCorrect,
      explanation: pickText(currentQuestion.explanation, locale),
      mistakeDiagnosis: isCorrect ? undefined : getMistakeDiagnosis(currentQuestion, locale),
      bittyReaction,
    });
  };

  const handleContinueAfterFeedback = () => {
    if (!isRefillMode && progress.hearts <= 0) {
      setFeedback({ open: false, isCorrect: false, explanation: '' });
      onHeartsDepleted();
      return;
    }

    if (questionIndex + 1 < totalQuestions) {
      const nextIdx = questionIndex + 1;
      setQuestionIndex(nextIdx);
      const ratio = nextIdx / totalQuestions;
      const isFinalQuestion = nextIdx === totalQuestions - 1;
      const halfwayIdx = Math.floor(totalQuestions / 2);

      if (motivationalOn && isFinalQuestion && totalQuestions >= 3 && !shownMilestones.final) {
        setShownMilestones((prev) => ({ ...prev, final: true }));
        setMotivationalBanner(
          pickNextBittyLine(bittyPersonality, 'finalQuestion', locale, learnerName)
        );
        resetQuestionState(true);
      } else if (motivationalOn && !shownMilestones.half && totalQuestions >= 3 && nextIdx === halfwayIdx) {
        setShownMilestones((prev) => ({ ...prev, half: true }));
        setMotivationalBanner(
          pickNextBittyLine(bittyPersonality, 'halfway', locale, learnerName)
        );
        resetQuestionState(true);
      } else if (motivationalOn && !shownMilestones.p60 && ratio >= 0.6 && totalQuestions >= 4) {
        setShownMilestones((prev) => ({ ...prev, p60: true }));
        setMotivationalBanner(
          pickNextBittyLine(bittyPersonality, 'motivate60', locale, learnerName)
        );
        resetQuestionState(true);
      } else if (motivationalOn && !shownMilestones.p30 && ratio >= 0.25 && totalQuestions >= 4) {
        setShownMilestones((prev) => ({ ...prev, p30: true }));
        setMotivationalBanner(
          pickNextBittyLine(bittyPersonality, 'motivate30', locale, learnerName)
        );
        resetQuestionState(true);
      } else {
        resetQuestionState(false);
      }
      return;
    }

    // Complete current lesson part (includes real combo milestone bonus XP & Points)
    const alreadyCompleted = progress.completedLessonIds.includes(lesson.id);
    const reward = calculateLessonReward(
      lesson,
      correctCount,
      totalQuestions,
      alreadyCompleted,
      isRefillMode,
      comboBonusXp,
      comboBonusPoints
    );
    const starsEarned = calculateStarsFromAccuracy(reward.accuracyPercent);
    const completedWholeLesson = alreadyCompleted || activePartNumber >= totalParts;
    const nextPartNumber =
      !isRefillMode && !completedWholeLesson && activePartNumber < totalParts
        ? activePartNumber + 1
        : null;

    triggerCompleteFeedback(soundOn, hapticsOn);
    if (bittyVoiceOn) {
      const victoryClip = isRefillMode
        ? 'lesson_hearts_refill'
        : !completedWholeLesson
        ? 'lesson_part_complete'
        : lesson.isCheckpoint || lesson.isFinalBoss
        ? 'lesson_unit_victory'
        : 'lesson_level_up';
      playBittyVoice(victoryClip, {
        locale,
        personality: bittyPersonality,
        enabled: true,
        volumePercent: sfxVolume,
      });
    }

    if (!isRefillMode && completedWholeLesson) {
      for (const timerId of starTimersRef.current) {
        window.clearTimeout(timerId);
      }
      starTimersRef.current = [];
      for (let s = 1; s <= starsEarned; s += 1) {
        const starNum = s as 1 | 2 | 3;
        const id = window.setTimeout(() => {
          triggerStarPopFeedback(starNum, soundOn, false);
        }, (s - 1) * 145 + 180);
        starTimersRef.current.push(id);
      }
    }

    const victoryEvent = isRefillMode
      ? 'recovery'
      : !completedWholeLesson
      ? 'partComplete'
      : lesson.isCheckpoint || lesson.isFinalBoss
      ? 'unitVictory'
      : 'lessonVictory';
    const victoryLine = pickNextBittyLine(
      bittyPersonality,
      victoryEvent,
      locale,
      learnerName
    );

    setCompletedSummary({
      xpEarned: reward.xpEarned,
      comboBonusXp: isRefillMode ? 0 : comboBonusXp,
      pointsEarned: reward.pointsEarned,
      comboBonusPoints: isRefillMode ? 0 : comboBonusPoints,
      accuracyPercent: reward.accuracyPercent,
      bestCombo,
      starsEarned,
      completedWholeLesson,
      nextPartNumber,
      victoryLine,
    });
    onCompleteLesson({
      lessonId: lesson.id,
      partNumber: activePartNumber,
      totalParts,
      xpEarned: reward.xpEarned,
      pointsEarned: reward.pointsEarned,
      starsEarned,
      accuracyPercent: reward.accuracyPercent,
      usedAnyClue: usedAnyClueRef.current,
      sandboxRuns: sandboxRunsRef.current,
      bestCombo,
      isRefillMode,
    });
  };

  const progressPercent = completedSummary
    ? 100
    : Math.round(((questionIndex + (feedback.open ? 1 : 0)) / totalQuestions) * 100);

  if (completedSummary) {
    const isPartOnlyComplete = !isRefillMode && !completedSummary.completedWholeLesson;
    const remainingParts = Math.max(0, totalParts - activePartNumber);

    return (
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col items-center justify-center px-4 py-10">
        <div
          data-testid="lesson-complete-card"
          className="animate-sheet-up w-full rounded-[20px] border p-6 text-center sm:p-8"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--app-border)',
          }}
        >
          <div className="mx-auto flex items-center justify-center gap-3">
            <BittyCompanion
              mood="happy"
              personality={bittyPersonality}
              size={58}
              label={strings.bittyHappyLabel}
            />
            {isRefillMode && (
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full"
                style={{
                  backgroundColor: 'var(--app-accent-soft)',
                  color: 'var(--app-accent)',
                }}
              >
                <Heart className="h-6 w-6" aria-hidden="true" />
              </span>
            )}
            {!isRefillMode && !isPartOnlyComplete && (
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full"
                style={{
                  backgroundColor: 'var(--app-accent-soft)',
                  color: 'var(--app-accent)',
                }}
              >
                <Award className="h-6 w-6" aria-hidden="true" />
              </span>
            )}
          </div>

          {!isRefillMode && !isPartOnlyComplete && (
            <div
              data-testid="lesson-complete-stars"
              className="mt-4 flex items-center justify-center gap-2.5"
              aria-label={`${strings.starsEarned}: ${completedSummary.starsEarned} / 3`}
            >
              {[1, 2, 3].map((starNumber, idx) => {
                const isEarned = starNumber <= completedSummary.starsEarned;
                return (
                  <span
                    key={starNumber}
                    className="animate-star-pop inline-flex items-center justify-center"
                    style={{ animationDelay: `${idx * 140}ms` }}
                  >
                    <Star
                      size={32}
                      className={isEarned ? 'fill-current' : ''}
                      style={{
                        color: isEarned ? 'var(--app-warning)' : 'var(--app-border)',
                      }}
                      aria-hidden="true"
                    />
                  </span>
                );
              })}
            </div>
          )}

          {/* Segmented Multi-Part Progress Bar on Part Complete */}
          {isPartOnlyComplete && (
            <div
              data-testid="part-complete-progress"
              className="mx-auto mt-4 max-w-[240px]"
            >
              <div
                className="grid gap-2"
                style={{ gridTemplateColumns: `repeat(${totalParts}, minmax(0, 1fr))` }}
                aria-label={strings.partRingProgressAria(activePartNumber, totalParts)}
              >
                {Array.from({ length: totalParts }, (_, idx) => (
                  <span
                    key={idx}
                    className="h-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        idx < activePartNumber ? 'var(--app-accent)' : 'var(--app-border)',
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <h1
            className="mt-4 text-2xl font-extrabold"
            style={{ color: 'var(--app-text)' }}
          >
            {isRefillMode
              ? strings.practiceCompleteTitle
              : isPartOnlyComplete
              ? strings.partCompleteTitle(activePartNumber, totalParts)
              : strings.lessonCompleteTitle}
          </h1>

          {/* Bitty personality celebration quote */}
          <p
            data-testid="lesson-complete-bitty-quote"
            className="mt-2 rounded-[12px] border px-3.5 py-2 text-xs font-semibold leading-relaxed sm:text-sm"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            {completedSummary.victoryLine}
          </p>

          <p
            className="mt-2 text-xs leading-relaxed sm:text-sm"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {isRefillMode
              ? strings.practiceCompleteSubtitle
              : isPartOnlyComplete
              ? strings.partCompleteSubtitle(remainingParts)
              : strings.lessonCompleteSubtitle}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 text-left">
            <div
              className="rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <p className="text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                {strings.xpEarned}
              </p>
              <p
                className="mt-1 text-xl font-bold tabular-nums"
                style={{ color: 'var(--app-accent)' }}
              >
                +{completedSummary.xpEarned} XP
              </p>
              {completedSummary.comboBonusXp > 0 && (
                <p
                  className="mt-1 text-[11px] font-semibold tabular-nums"
                  style={{ color: 'var(--app-warning)' }}
                >
                  {strings.comboBonusXpSummary(completedSummary.comboBonusXp)}
                </p>
              )}
            </div>

            <div
              className="rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <p className="text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                {isRefillMode ? strings.heartsRestored : strings.pointsEarned}
              </p>
              <p
                className="mt-1 flex items-center gap-1.5 text-xl font-bold tabular-nums"
                style={{ color: 'var(--app-text)' }}
              >
                {!isRefillMode && (
                  <Coins className="h-4 w-4 shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                )}
                <span>
                  {isRefillMode
                    ? `${progress.maxHearts}/${progress.maxHearts}`
                    : `+${completedSummary.pointsEarned} ${strings.points}`}
                </span>
              </p>
              {!isRefillMode && completedSummary.comboBonusPoints > 0 && (
                <p
                  className="mt-1 text-[11px] font-semibold tabular-nums"
                  style={{ color: 'var(--app-warning)' }}
                >
                  {strings.comboBonusPointsSummary(completedSummary.comboBonusPoints)}
                </p>
              )}
            </div>

            <div
              className="rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <p className="text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                {strings.accuracy}
              </p>
              <p
                className="mt-1 text-xl font-bold tabular-nums"
                style={{ color: 'var(--app-text)' }}
              >
                {completedSummary.accuracyPercent}%
              </p>
            </div>

            <div
              className="rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <p className="text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                {strings.bestCombo}
              </p>
              <p
                className="mt-1 text-xl font-bold tabular-nums"
                style={{ color: 'var(--app-text)' }}
              >
                {completedSummary.bestCombo}x
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            {completedSummary.nextPartNumber && onStartNextPart && (
              <button
                type="button"
                data-testid="continue-next-part-btn"
                onClick={() => onStartNextPart(completedSummary.nextPartNumber!)}
                className="tactile-btn flex min-h-[48px] w-full items-center justify-center rounded-[14px] border px-5 text-sm font-bold cursor-pointer"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  color: 'var(--app-on-accent)',
                  borderColor: 'var(--app-accent-depth)',
                }}
              >
                {strings.continueNextPartBtn(completedSummary.nextPartNumber, totalParts)}
              </button>
            )}

            <button
              type="button"
              data-testid="back-to-path-btn"
              onClick={onExit}
              className={
                completedSummary.nextPartNumber && onStartNextPart
                  ? 'interactive-card flex min-h-[46px] w-full items-center justify-center rounded-[14px] border px-5 text-sm font-bold cursor-pointer'
                  : 'tactile-btn flex min-h-[48px] w-full items-center justify-center rounded-[14px] border px-5 text-sm font-bold cursor-pointer'
              }
              style={
                completedSummary.nextPartNumber && onStartNextPart
                  ? {
                      backgroundColor: 'var(--app-bg)',
                      color: 'var(--app-text)',
                      borderColor: 'var(--app-border)',
                    }
                  : {
                      backgroundColor: 'var(--app-accent)',
                      color: 'var(--app-on-accent)',
                      borderColor: 'var(--app-accent-depth)',
                    }
              }
            >
              {strings.backToPath}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="lesson-screen-shell"
      className="mx-auto flex h-[100dvh] max-h-[100dvh] w-full max-w-3xl flex-col overflow-hidden"
    >
      {/* 1. Top Bar (shrink-0, zero wrap/clip on 360px) */}
      <header
        data-testid="lesson-top-bar"
        className="flex shrink-0 items-center gap-2 px-3.5 pb-2.5 pt-3.5 sm:gap-3 sm:px-6 lg:pt-5"
      >
        <button
          type="button"
          onClick={() => setShowExitConfirm(true)}
          aria-label={strings.close}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border cursor-pointer"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div
          className="h-3 min-w-0 flex-1 overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--app-surface)' }}
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Lesson progress"
        >
          <div
            className="h-full w-full origin-left rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1.15,0.36,1)]"
            style={{
              transform: `scaleX(${Math.max(0, Math.min(1, progressPercent / 100))})`,
              backgroundColor: 'var(--app-accent)',
            }}
          />
        </div>

        {/* Hearts */}
        {isRefillMode ? (
          <div
            role="status"
            className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[12px] border px-2.5 text-sm font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
            aria-label={`${strings.hearts}: ${strings.refillSessionBanner}`}
          >
            <ShieldCheck
              className="h-4 w-4 shrink-0"
              style={{ color: 'var(--app-success)' }}
              aria-hidden="true"
            />
            <span>∞</span>
          </div>
        ) : (
          <button
            key={`hearts-${heartPulseTick}`}
            type="button"
            onClick={() => {
              triggerTapFeedback(soundOn, hapticsOn);
              if (progress.hearts <= 0) {
                onHeartsDepleted();
              } else if (onOpenPointShop) {
                onOpenPointShop();
              } else {
                onHeartsDepleted();
              }
            }}
            data-testid="lesson-hearts-btn"
            className={`interactive-card flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[12px] border px-2.5 text-sm font-bold tabular-nums cursor-pointer ${
              heartPulseTick > 0 ? 'animate-heart-hurt' : ''
            }`}
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor:
                progress.hearts <= 0
                  ? 'var(--app-error-border)'
                  : 'var(--app-border)',
              color: 'var(--app-text)',
            }}
            aria-label={`${strings.hearts}: ${progress.hearts}`}
          >
            <Heart
              className="h-4 w-4 shrink-0"
              style={{ color: 'var(--app-error)' }}
              aria-hidden="true"
            />
            <span>{progress.hearts}</span>
          </button>
        )}

        {/* Cheat Sheet Icon Button */}
        <button
          type="button"
          onClick={() => onOpenCheatSheet(unit.cheatSheet)}
          aria-label={strings.openCheatSheet}
          className="interactive-card flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border cursor-pointer"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Clue Button */}
        <button
          type="button"
          data-testid="lesson-clue-btn"
          onClick={handleRequestHint}
          aria-label={`${strings.hintButton} (${strings.hintCluesRemaining(progress.clues)})`}
          className="interactive-card flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[12px] border px-2.5 text-xs font-bold cursor-pointer whitespace-nowrap sm:px-3"
          style={{
            backgroundColor:
              hintStage > 0
                ? 'var(--app-accent-soft)'
                : progress.clues <= 0
                ? 'var(--app-warning-bg)'
                : 'var(--app-surface)',
            borderColor:
              hintStage > 0
                ? 'var(--app-accent)'
                : progress.clues <= 0
                ? 'var(--app-warning-border)'
                : 'var(--app-border)',
            color:
              hintStage > 0
                ? 'var(--app-accent)'
                : progress.clues <= 0
                ? 'var(--app-warning)'
                : 'var(--app-text)',
          }}
        >
          <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">{progress.clues}</span>
        </button>
      </header>

      {/* 2. Scrollable Question Stage (flex-1 min-h-0 overflow-y-auto overscroll-contain) */}
      <div
        ref={questionStageRef}
        data-testid="lesson-question-stage"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3.5 pb-6 pt-1 sm:px-6"
      >
      {/* Refill mode indicator */}
      {isRefillMode && (
        <div
          className="mt-4 flex items-center gap-2 rounded-[12px] border px-3.5 py-2 text-xs font-semibold"
          style={{
            backgroundColor: 'var(--app-success-bg)',
            borderColor: 'var(--app-success-border)',
            color: 'var(--app-success)',
          }}
        >
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{strings.refillSessionBanner}</span>
        </div>
      )}

      {/* Duolingo-Style Streak / Combo Milestone Celebration Banner */}
      {activeMilestone && (
        <div
          data-testid="combo-milestone-banner"
          role="status"
          aria-live="assertive"
          className="animate-combo-pop mt-4 flex items-center gap-3 rounded-[16px] border px-4 py-3"
          style={{
            backgroundColor: 'var(--app-warning-bg)',
            borderColor: 'var(--app-warning-border)',
            color: 'var(--app-text)',
          }}
        >
          <BittyCompanion
            mood="happy"
            personality={bittyPersonality}
            size={42}
            label={strings.bittyHappyLabel}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <Flame
                className="h-4 w-4 shrink-0"
                style={{ color: 'var(--app-warning)' }}
                aria-hidden="true"
              />
              <p
                className="text-sm font-extrabold"
                style={{ color: 'var(--app-warning)' }}
              >
                {activeMilestone.tier === 'perfect'
                  ? strings.comboMilestonePerfectTitle
                  : activeMilestone.tier === 'streak_5'
                  ? strings.comboMilestone5Title
                  : strings.comboMilestone3Title}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bitty Personalized Motivational Message Banner (respects Settings -> Pesan motivasi) */}
      {motivationalOn && motivationalBanner && !activeMilestone && (
        <div
          data-testid="lesson-motivational-banner"
          role="status"
          aria-live="polite"
          className="animate-combo-pop mt-4 flex items-center justify-between gap-3 rounded-[16px] border px-3.5 py-2.5"
          style={{
            backgroundColor: 'var(--app-accent-soft)',
            borderColor: 'var(--app-accent)',
            color: 'var(--app-text)',
          }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <BittyCompanion
              mood={hadRecentMistake ? 'diagnose' : 'happy'}
              personality={bittyPersonality}
              size={38}
              label={strings.bittyHappyLabel}
            />
            <p className="text-xs font-bold leading-snug sm:text-sm">
              {motivationalBanner}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMotivationalBanner(null)}
            aria-label={strings.close}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
            style={{ color: 'var(--app-text-muted)' }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Question Stage */}
      {currentQuestion && (
        <main key={currentQuestion.id} className="animate-question-in mt-5 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {!isRefillMode && totalParts > 1 && (
                <span
                  data-testid="lesson-part-pill"
                  className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums"
                  style={{
                    backgroundColor: 'var(--app-accent-soft)',
                    borderColor: 'var(--app-accent)',
                    color: 'var(--app-accent)',
                  }}
                >
                  {strings.partOfTotal(activePartNumber, totalParts)}
                </span>
              )}
              <p className="text-xs font-bold" style={{ color: 'var(--app-text-muted)' }}>
                {strings.questionTypeLabels[currentQuestion.type]} / {questionIndex + 1}{' '}
                {locale === 'id' ? 'dari' : 'of'} {totalQuestions}
              </p>
            </div>

            {combo >= 3 && (
              <span
                className="inline-flex items-center gap-1 rounded-[8px] border px-2.5 py-0.5 text-xs font-bold tabular-nums"
                style={{
                  backgroundColor: 'var(--app-warning-bg)',
                  borderColor: 'var(--app-warning-border)',
                  color: 'var(--app-warning)',
                }}
              >
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{strings.comboBadge(combo)}</span>
              </span>
            )}
          </div>

          <h1
            className="mt-2 text-lg font-bold leading-snug sm:text-xl"
            style={{ color: 'var(--app-text)', textWrap: 'balance' }}
          >
            {pickText(currentQuestion.prompt, locale)}
          </h1>

          {/* Stage 1 Concept Clue Card with Bitty Thinking Companion */}
          {hintStage >= 1 && (
            <div
              data-testid="hint-concept-card"
              className="animate-sheet-up mt-4 rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-warning-bg)',
                borderColor: 'var(--app-warning-border)',
              }}
            >
              <div className="flex items-start gap-3">
                <BittyCompanion
                  mood="thinking"
                  personality={bittyPersonality}
                  size={44}
                  label={strings.bittyThinkingLabel}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <Lightbulb
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: 'var(--app-warning)' }}
                      aria-hidden="true"
                    />
                    <p
                      className="text-xs font-bold"
                      style={{ color: 'var(--app-warning)' }}
                    >
                      {strings.hintStage1Title}
                    </p>
                  </div>
                  <p
                    className="mt-1 text-xs font-semibold"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {hintBittyLine}
                  </p>
                  <p
                    className="mt-1 text-sm leading-relaxed"
                    style={{ color: 'var(--app-text)' }}
                  >
                    {pickText(currentQuestion.conceptHint, locale)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {hintNotice && (
            <p
              className="mt-2.5 text-xs font-semibold"
              style={{ color: 'var(--app-accent)' }}
              role="status"
            >
              {hintNotice}
            </p>
          )}

          {resolvedLivePreviewHtml && (
            <div className="mt-4">
              <LiveHtmlPreview
                html={resolvedLivePreviewHtml}
                label={strings.livePreviewLabel}
                height={104}
              />
            </div>
          )}

          {/* Question Type 1: arrange_blocks */}
          {currentQuestion.type === 'arrange_blocks' && (
            <div className="mt-6 space-y-5 overflow-visible">
              {/* Answer Tray */}
              <div
                data-testid="arrange-answer-tray"
                className="min-h-[84px] overflow-visible rounded-[14px] border p-4"
                style={{
                  backgroundColor: 'var(--app-code-bg)',
                  borderColor: 'var(--app-border)',
                }}
                aria-label="Answer assembly tray"
              >
                {placedBlocks.length === 0 ? (
                  <p className="text-sm" style={{ color: 'var(--app-text-muted)' }}>
                    {strings.arrangePlaceholder}
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {placedBlocks.map((item, idx) => (
                      <CodeBlockChip
                        key={`placed-${item.bankIndex}`}
                        ref={(el) => {
                          if (el) {
                            placedBlockRefs.current.set(item.bankIndex, el);
                          } else {
                            placedBlockRefs.current.delete(item.bankIndex);
                          }
                        }}
                        testId={`placed-block-${item.bankIndex}`}
                        label={item.token}
                        fontSizePx={codePx}
                        variant="placed"
                        locked={item.locked}
                        disabled={feedback.open}
                        onClick={() => handleRemoveBlock(idx)}
                        ariaLabel={`Remove ${item.token}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Available Scrambled Blocks (recessed placeholders preserve exact geometry) */}
              <div data-testid="arrange-word-bank" className="flex flex-wrap gap-2.5 overflow-visible">
                {(currentQuestion as ArrangeBlocksQuestion).blocks.map((token, idx) => {
                  const isUsed = placedBlocks.some((p) => p.bankIndex === idx);
                  return (
                    <CodeBlockChip
                      key={`bank-${idx}`}
                      ref={(el) => {
                        if (el) {
                          bankBlockRefs.current.set(idx, el);
                        } else {
                          bankBlockRefs.current.delete(idx);
                        }
                      }}
                      testId={`bank-block-${idx}`}
                      label={token}
                      fontSizePx={codePx}
                      disabled={isUsed || feedback.open}
                      used={isUsed}
                      onClick={() => handlePlaceBlock(idx, token)}
                      ariaLabel={`Add block ${token}`}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Question Type 2: fill_blank */}
          {currentQuestion.type === 'fill_blank' && (
            <div className="mt-6 space-y-5 overflow-visible">
              <div
                className="font-code max-w-full overflow-x-auto rounded-[14px] border p-4 leading-relaxed sm:p-5"
                style={{
                  fontSize: 'var(--code-font-size, 15px)',
                  backgroundColor: 'var(--app-code-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <pre className="max-w-full whitespace-pre-wrap break-words">
                  <span>{(currentQuestion as FillBlankQuestion).codeBefore}</span>
                  <button
                    ref={fillBlankSlotRef}
                    type="button"
                    data-testid="fill-blank-slot"
                    disabled={!selectedOption || feedback.open}
                    onClick={handleClearFillBlank}
                    aria-label={
                      selectedOption
                        ? `Remove ${selectedOption}`
                        : strings.arrangePlaceholder
                    }
                    className="tactile-btn inline-flex min-h-[34px] min-w-[64px] items-center justify-center rounded-[8px] border px-2.5 py-0.5 text-center font-semibold align-baseline cursor-pointer disabled:cursor-default"
                    style={{
                      backgroundColor: selectedOption
                        ? 'var(--app-accent)'
                        : 'var(--app-accent-soft)',
                      color: selectedOption
                        ? 'var(--app-on-accent)'
                        : 'var(--app-accent)',
                      borderColor: selectedOption
                        ? 'var(--app-accent-depth)'
                        : 'var(--app-accent)',
                      borderBottomWidth: selectedOption ? '3px' : '1px',
                    }}
                  >
                    {selectedOption ?? '_____'}
                  </button>
                  <span>{(currentQuestion as FillBlankQuestion).codeAfter}</span>
                </pre>
              </div>

              <div data-testid="fill-blank-bank" className="flex flex-wrap gap-2.5 overflow-visible">
                {(currentQuestion as FillBlankQuestion).options.map((opt, idx) => {
                  const isEliminated =
                    stage2Assist?.eliminatedOptions?.includes(opt) ?? false;
                  const isPlacedInBlank = selectedOption === opt;
                  return (
                    <CodeBlockChip
                      key={opt}
                      ref={(el) => {
                        if (el) {
                          fillOptionRefs.current.set(opt, el);
                        } else {
                          fillOptionRefs.current.delete(opt);
                        }
                      }}
                      testId={`fill-option-${idx}`}
                      label={opt}
                      fontSizePx={codePx}
                      used={isPlacedInBlank}
                      eliminated={isEliminated}
                      disabled={feedback.open || isPlacedInBlank}
                      onClick={() => handleSelectFillOption(opt)}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Question Type 3: bug_hunter */}
          {currentQuestion.type === 'bug_hunter' && (
            <div className="mt-6 space-y-3">
              <p className="text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                {strings.tapLineToReportBug}
              </p>
              <div
                className="overflow-hidden rounded-[14px] border"
                style={{
                  backgroundColor: 'var(--app-code-bg)',
                  borderColor: 'var(--app-border)',
                }}
              >
                {(currentQuestion as BugHunterQuestion).codeLines.map((line, idx) => {
                  const isSelected = selectedLineIndex === idx;
                  const isEliminated =
                    stage2Assist?.eliminatedLineIndices?.includes(idx) ?? false;

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={feedback.open || isEliminated}
                      onClick={() => {
                        triggerTapFeedback(soundOn, hapticsOn);
                        setSelectedLineIndex(idx);
                      }}
                      aria-pressed={isSelected}
                      aria-label={`Line ${idx + 1}: ${line}`}
                      className="flex min-h-[48px] w-full items-center gap-3 border-b px-4 py-3 text-left transition-[transform,background-color] duration-150 last:border-b-0 active:scale-[0.985] cursor-pointer disabled:cursor-not-allowed disabled:active:scale-100"
                      style={{
                        borderColor: 'var(--app-border)',
                        backgroundColor: isSelected
                          ? 'var(--app-accent-soft)'
                          : 'transparent',
                        opacity: isEliminated ? 0.36 : 1,
                      }}
                    >
                      <span
                        className="font-code w-6 shrink-0 text-right text-xs font-semibold tabular-nums"
                        style={{
                          color: isSelected
                            ? 'var(--app-accent)'
                            : 'var(--app-text-muted)',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <code
                        className="font-code flex-1 whitespace-pre-wrap break-all"
                        style={{
                          fontSize: 'var(--code-font-size, 15px)',
                          color: isSelected ? 'var(--app-accent)' : 'var(--app-text)',
                          textDecoration: isEliminated ? 'line-through' : 'none',
                        }}
                      >
                        {line}
                      </code>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Question Type 4: match_pairs */}
          {currentQuestion.type === 'match_pairs' && (
            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span style={{ color: 'var(--app-text-muted)' }}>
                  {strings.matchPairsInstruction}
                </span>
                <span
                  className="font-semibold tabular-nums"
                  style={{ color: 'var(--app-accent)' }}
                >
                  {strings.matchPairsProgress(
                    matchedPairIds.length,
                    (currentQuestion as MatchPairsQuestion).pairs.length
                  )}
                </span>
              </div>

              {matchMismatch && (
                <p
                  className="text-xs font-semibold"
                  style={{ color: 'var(--app-error)' }}
                  role="status"
                >
                  {strings.mismatchTryAgain}
                </p>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Left Column: Syntax / Keyword */}
                <div className="min-w-0 space-y-2.5">
                  {(currentQuestion as MatchPairsQuestion).pairs.map((pair) => {
                    const isMatched = matchedPairIds.includes(pair.id);
                    const isSelected = selectedLeftPairId === pair.id;
                    const isHinted = stage2Assist?.highlightedPairId === pair.id;
                    const isJustMatched = justMatchedPairId === pair.id;
                    const isShaking = mismatchPair?.leftId === pair.id;

                    return (
                      <button
                        key={pair.id}
                        type="button"
                        data-testid={`match-left-${pair.id}`}
                        disabled={isMatched || feedback.open}
                        onClick={() => handlePairPick('left', pair.id)}
                        aria-pressed={isSelected}
                        className={`tactile-btn font-code flex min-h-[52px] w-full min-w-0 items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 text-left font-medium cursor-pointer disabled:cursor-default sm:px-4 ${
                          isShaking
                            ? 'animate-pair-shake'
                            : isJustMatched
                            ? 'animate-match-pop'
                            : isSelected
                            ? 'animate-pair-select'
                            : ''
                        }`}
                        style={{
                          fontSize: 'var(--code-font-size, 15px)',
                          backgroundColor: isShaking
                            ? 'var(--app-error-bg)'
                            : isMatched
                            ? 'var(--app-success-bg)'
                            : isSelected
                            ? 'var(--app-accent)'
                            : isHinted
                            ? 'var(--app-warning-bg)'
                            : 'var(--app-surface)',
                          color: isShaking
                            ? 'var(--app-error)'
                            : isMatched
                            ? 'var(--app-success)'
                            : isSelected
                            ? 'var(--app-on-accent)'
                            : 'var(--app-text)',
                          borderColor: isShaking
                            ? 'var(--app-error-border)'
                            : isMatched
                            ? 'var(--app-success-border)'
                            : isSelected
                            ? 'var(--app-accent-depth)'
                            : isHinted
                            ? 'var(--app-warning)'
                            : 'var(--app-border)',
                          opacity: isMatched && !isJustMatched ? 0.72 : 1,
                        }}
                      >
                        <span className="min-w-0 break-words">{pair.left}</span>
                        {isMatched && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>

                {/* Right Column: Meaning / Function */}
                <div className="min-w-0 space-y-2.5">
                  {orderedRightPairs.map((pair) => {
                    const isMatched = matchedPairIds.includes(pair.id);
                    const isSelected = selectedRightPairId === pair.id;
                    const isHinted = stage2Assist?.highlightedPairId === pair.id;
                    const isJustMatched = justMatchedPairId === pair.id;
                    const isShaking = mismatchPair?.rightId === pair.id;

                    return (
                      <button
                        key={pair.id}
                        type="button"
                        data-testid={`match-right-${pair.id}`}
                        disabled={isMatched || feedback.open}
                        onClick={() => handlePairPick('right', pair.id)}
                        aria-pressed={isSelected}
                        className={`tactile-btn flex min-h-[52px] w-full min-w-0 items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 text-left text-sm font-medium cursor-pointer disabled:cursor-default sm:px-4 ${
                          isShaking
                            ? 'animate-pair-shake'
                            : isJustMatched
                            ? 'animate-match-pop'
                            : isSelected
                            ? 'animate-pair-select'
                            : ''
                        }`}
                        style={{
                          backgroundColor: isShaking
                            ? 'var(--app-error-bg)'
                            : isMatched
                            ? 'var(--app-success-bg)'
                            : isSelected
                            ? 'var(--app-accent)'
                            : isHinted
                            ? 'var(--app-warning-bg)'
                            : 'var(--app-surface)',
                          color: isShaking
                            ? 'var(--app-error)'
                            : isMatched
                            ? 'var(--app-success)'
                            : isSelected
                            ? 'var(--app-on-accent)'
                            : 'var(--app-text)',
                          borderColor: isShaking
                            ? 'var(--app-error-border)'
                            : isMatched
                            ? 'var(--app-success-border)'
                            : isSelected
                            ? 'var(--app-accent-depth)'
                            : isHinted
                            ? 'var(--app-warning)'
                            : 'var(--app-border)',
                          opacity: isMatched && !isJustMatched ? 0.72 : 1,
                        }}
                      >
                        <span className="min-w-0 break-words">{pickText(pair.right, locale)}</span>
                        {isMatched && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Question Type 5: type_code (Typing Coding Prompt + Quick Symbol Chips) */}
          {currentQuestion.type === 'type_code' && (() => {
            const q = currentQuestion as TypeCodeQuestion;
            const defaultChips = unit.id.startsWith('go_') ? GO_SYMBOL_CHIPS : DEFAULT_SYMBOL_CHIPS;
            const chips = q.helperChips && q.helperChips.length > 0 ? q.helperChips : defaultChips;
            return (
              <div className="mt-6 space-y-4">
                <div
                  className="rounded-[16px] border p-4 sm:p-5"
                  style={{
                    backgroundColor: 'var(--app-code-bg)',
                    borderColor: 'var(--app-border)',
                  }}
                >
                  {q.codePrefix && (
                    <pre
                      className="font-code mb-2.5 max-w-full overflow-x-auto whitespace-pre-wrap break-words opacity-85"
                      style={{ fontSize: 'var(--code-font-size, 15px)', color: 'var(--app-text)' }}
                    >
                      {q.codePrefix}
                    </pre>
                  )}

                  <div className="relative flex items-center">
                    <input
                      ref={codeInputRef}
                      type="text"
                      data-testid="type-code-input"
                      value={typedCode}
                      disabled={feedback.open}
                      autoComplete="off"
                      autoCapitalize="off"
                      autoCorrect="off"
                      spellCheck={false}
                      placeholder={q.placeholder || strings.typeCodePlaceholder}
                      onChange={(e) => setTypedCode(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && canCheckAnswer) {
                          e.preventDefault();
                          handleCheckAnswer();
                        }
                      }}
                      className="font-code min-h-[50px] w-full min-w-0 rounded-[12px] border-2 py-2.5 pl-3.5 pr-12 font-semibold outline-none transition-colors"
                      style={{
                        fontSize: 'var(--code-font-size, 15px)',
                        backgroundColor: 'var(--app-surface)',
                        borderColor: typedCode.trim() ? 'var(--app-accent)' : 'var(--app-border)',
                        color: 'var(--app-text)',
                      }}
                    />
                    {typedCode.length > 0 && !feedback.open && (
                      <button
                        type="button"
                        data-testid="type-code-clear-btn"
                        aria-label={locale === 'id' ? 'Bersihkan kode' : 'Clear code'}
                        onClick={() => {
                          triggerTapFeedback(soundOn, hapticsOn);
                          setTypedCode('');
                          codeInputRef.current?.focus();
                        }}
                        className="absolute right-1 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px]"
                        style={{ color: 'var(--app-text-muted)' }}
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {q.codeSuffix && (
                    <pre
                      className="font-code mt-2.5 max-w-full overflow-x-auto whitespace-pre-wrap break-words opacity-85"
                      style={{ fontSize: 'var(--code-font-size, 15px)', color: 'var(--app-text)' }}
                    >
                      {q.codeSuffix}
                    </pre>
                  )}
                </div>

                {/* Quick Symbol Helper Bar */}
                <div>
                  <p
                    className="mb-2 text-[11px] font-bold tracking-wide uppercase"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.typeCodeHelperLabel}
                  </p>
                  <div className="horizontal-tab-strip flex flex-nowrap gap-2 py-0.5 sm:flex-wrap">
                    {chips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        disabled={feedback.open}
                        data-testid={`type-code-chip-${chip}`}
                        onClick={(e) => handleInsertHelperChip(chip, e.currentTarget)}
                        className="tactile-btn font-code flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] border px-3 font-bold disabled:opacity-45"
                        style={{
                          fontSize: 'var(--code-font-size, 15px)',
                          backgroundColor: 'var(--app-surface)',
                          borderColor: 'var(--app-border)',
                          color: 'var(--app-accent)',
                        }}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Question Type 6: predict_output (Mini Terminal + 4 Output Choices) */}
          {currentQuestion.type === 'predict_output' && (() => {
            const q = currentQuestion as PredictOutputQuestion;
            return (
              <div className="mt-6 space-y-4">
                <div
                  className="overflow-hidden rounded-[16px] border"
                  style={{
                    backgroundColor: 'var(--app-code-bg)',
                    borderColor: 'var(--app-border)',
                  }}
                >
                  <div
                    className="flex items-center justify-between border-b px-4 py-2.5"
                    style={{
                      backgroundColor: 'var(--app-surface)',
                      borderColor: 'var(--app-border)',
                    }}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--app-text-muted)' }}>
                      <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                      <span>{strings.predictOutputTerminalTitle}</span>
                    </div>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full opacity-55" style={{ backgroundColor: 'var(--app-error)' }} />
                      <span className="h-2.5 w-2.5 rounded-full opacity-55" style={{ backgroundColor: 'var(--app-warning)' }} />
                      <span className="h-2.5 w-2.5 rounded-full opacity-55" style={{ backgroundColor: 'var(--app-success)' }} />
                    </div>
                  </div>
                  <pre
                    className="font-code max-w-full overflow-x-auto p-4 leading-relaxed"
                    style={{ fontSize: 'var(--code-font-size, 15px)', color: 'var(--app-text)' }}
                  >
                    <code>{q.codeSnippet}</code>
                  </pre>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const isSelected = selectedOption === opt;
                    const isEliminated =
                      stage2Assist?.eliminatedOptions?.includes(opt) ?? false;
                    return (
                      <button
                        key={`${opt}-${idx}`}
                        type="button"
                        disabled={feedback.open || isEliminated}
                        data-testid={`predict-option-${idx}`}
                        aria-pressed={isSelected}
                        onClick={() => {
                          triggerTapFeedback(soundOn, hapticsOn);
                          setSelectedOption(opt);
                        }}
                        className="tactile-btn font-code flex min-h-[54px] cursor-pointer items-center justify-between gap-2 rounded-[14px] border px-4 py-3 text-left font-bold disabled:cursor-not-allowed"
                        style={{
                          fontSize: 'var(--code-font-size, 15px)',
                          backgroundColor: isSelected ? 'var(--app-accent)' : 'var(--app-surface)',
                          borderColor: isSelected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                          color: isSelected ? 'var(--app-on-accent)' : 'var(--app-text)',
                          opacity: isEliminated ? 0.35 : 1,
                          textDecoration: isEliminated ? 'line-through' : 'none',
                        }}
                      >
                        <span className="break-all">{opt}</span>
                        {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Question Type 7a: multi_select (Select All Valid Statements) */}
          {currentQuestion.type === 'multi_select' && (() => {
            const q = currentQuestion as MultiSelectQuestion;
            return (
              <div className="mt-6 space-y-4">
                {q.codeSnippet && (
                  <pre
                    className="font-code max-w-full overflow-x-auto rounded-[14px] border p-4 leading-relaxed"
                    style={{
                      fontSize: 'var(--code-font-size, 15px)',
                      backgroundColor: 'var(--app-code-bg)',
                      borderColor: 'var(--app-border)',
                      color: 'var(--app-text)',
                    }}
                  >
                    <code>{q.codeSnippet}</code>
                  </pre>
                )}

                <p className="text-xs font-semibold" style={{ color: 'var(--app-text-muted)' }}>
                  {strings.multiSelectInstruction}
                </p>

                <div className="space-y-2.5">
                  {q.options.map((opt) => {
                    const isChecked = selectedMultiIds.includes(opt.id);
                    const isHinted = stage2Assist?.highlightedOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={feedback.open}
                        data-testid={`multiselect-option-${opt.id}`}
                        aria-pressed={isChecked}
                        onClick={() => handleToggleMultiSelect(opt.id)}
                        className="tactile-btn flex min-h-[54px] w-full cursor-pointer items-center gap-3 rounded-[14px] border px-4 py-3 text-left text-sm font-semibold"
                        style={{
                          backgroundColor: isChecked
                            ? 'var(--app-accent-soft)'
                            : isHinted
                            ? 'var(--app-warning-bg)'
                            : 'var(--app-surface)',
                          borderColor: isChecked
                            ? 'var(--app-accent)'
                            : isHinted
                            ? 'var(--app-warning)'
                            : 'var(--app-border)',
                          color: 'var(--app-text)',
                        }}
                      >
                        {isChecked ? (
                          <CheckSquare
                            className="h-5 w-5 shrink-0"
                            style={{ color: 'var(--app-accent)' }}
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="h-5 w-5 shrink-0"
                            style={{ color: 'var(--app-text-muted)' }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="leading-snug">{pickText(opt.label, locale)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Question Type 7b: true_false (True / False Verification) */}
          {currentQuestion.type === 'true_false' && (() => {
            const q = currentQuestion as TrueFalseQuestion;
            return (
              <div className="mt-6 space-y-4">
                {q.codeSnippet && (
                  <pre
                    className="font-code max-w-full overflow-x-auto rounded-[14px] border p-4 leading-relaxed"
                    style={{
                      fontSize: 'var(--code-font-size, 15px)',
                      backgroundColor: 'var(--app-code-bg)',
                      borderColor: 'var(--app-border)',
                      color: 'var(--app-text)',
                    }}
                  >
                    <code>{q.codeSnippet}</code>
                  </pre>
                )}

                <div
                  className="rounded-[16px] border p-4 text-sm font-semibold leading-relaxed"
                  style={{
                    backgroundColor: 'var(--app-surface)',
                    borderColor: 'var(--app-border)',
                    color: 'var(--app-text)',
                  }}
                >
                  {pickText(q.statement, locale)}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {([
                    { value: true, label: strings.trueLabel, testId: 'tf-true-btn', idKey: 'true' },
                    { value: false, label: strings.falseLabel, testId: 'tf-false-btn', idKey: 'false' },
                  ] as const).map((item) => {
                    const isSelected = booleanChoice === item.value;
                    const isHinted = stage2Assist?.highlightedOptionId === item.idKey;
                    return (
                      <button
                        key={item.idKey}
                        type="button"
                        disabled={feedback.open}
                        data-testid={item.testId}
                        aria-pressed={isSelected}
                        onClick={() => {
                          triggerTapFeedback(soundOn, hapticsOn);
                          setBooleanChoice(item.value);
                        }}
                        className="tactile-btn flex min-h-[60px] cursor-pointer items-center justify-center gap-2 rounded-[16px] border px-4 text-base font-extrabold"
                        style={{
                          backgroundColor: isSelected
                            ? 'var(--app-accent)'
                            : isHinted
                            ? 'var(--app-warning-bg)'
                            : 'var(--app-surface)',
                          borderColor: isSelected
                            ? 'var(--app-accent-depth)'
                            : isHinted
                            ? 'var(--app-warning)'
                            : 'var(--app-border)',
                          color: isSelected ? 'var(--app-on-accent)' : 'var(--app-text)',
                        }}
                      >
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </main>
      )}

      </div>

      {/* 3. Bottom Action & Feedback Dock (shrink-0 inside flex flow, NEVER overlaps quiz options) */}
      <div
        data-testid="lesson-bottom-dock"
        className="pb-safe shrink-0 border-t px-3.5 pt-3 sm:px-6"
        style={{
          backgroundColor: 'var(--app-bg)',
          borderColor: 'var(--app-border)',
        }}
      >
        {!feedback.open ? (
          <button
            type="button"
            disabled={!canCheckAnswer}
            onClick={handleCheckAnswer}
            data-testid="lesson-check-btn"
            className="tactile-btn flex min-h-[48px] w-full items-center justify-center rounded-[14px] border px-5 text-sm font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: 'var(--app-accent)',
              color: 'var(--app-on-accent)',
              borderColor: 'var(--app-accent-depth)',
            }}
          >
            {strings.checkAnswer}
          </button>
        ) : (
          <AnswerFeedbackSheet
            isOpen={feedback.open}
            isCorrect={feedback.isCorrect}
            explanation={feedback.explanation}
            mistakeDiagnosis={feedback.mistakeDiagnosis}
            bittyReaction={feedback.bittyReaction}
            personality={bittyPersonality}
            locale={locale}
            onContinue={handleContinueAfterFeedback}
          />
        )}
      </div>

      {/* Exit Confirmation Dialog (Portaled to document.body) */}
      {showExitConfirm &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'var(--app-scrim)' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-dialog-title"
            onClick={() => setShowExitConfirm(false)}
          >
            <div
              className="animate-modal-pop w-full max-w-sm overflow-hidden rounded-[20px] border p-5"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2
                id="exit-dialog-title"
                className="text-base font-bold"
                style={{ color: 'var(--app-text)' }}
              >
                {strings.exitLessonTitle}
              </h2>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: 'var(--app-text-muted)' }}
              >
                {strings.exitLessonBody}
              </p>
              <div className="mt-5 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowExitConfirm(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-[14px] border px-4 text-sm font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--app-bg)',
                    borderColor: 'var(--app-border)',
                    color: 'var(--app-text)',
                  }}
                >
                  {strings.stayInLesson}
                </button>
                <button
                  type="button"
                  onClick={onExit}
                  className="tactile-btn flex min-h-[44px] items-center justify-center rounded-[14px] border px-4 text-sm font-bold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--app-error)',
                    color: 'var(--app-on-error)',
                    borderColor: 'var(--app-error-border)',
                  }}
                >
                  {strings.exitLessonConfirm}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
