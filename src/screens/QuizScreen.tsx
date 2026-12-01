import React, { useCallback, useMemo, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { AnswerButton } from '../components/AnswerButton';
import { QuizSummaryModal } from '../components/QuizSummaryModal';
import { ScoreKeeperRow } from '../components/ScoreKeeperRow';
import { QUIZ_QUESTIONS } from '../constants/quizQuestions';
import { COLORS } from '../constants/theme';
import { QuizBrain } from '../models/QuizBrain';

const ANSWER_OPTIONS = [
  {
    label: 'Đúng',
    value: true,
    backgroundColor: COLORS.trueGreen,
    pressedColor: COLORS.trueGreenPressed,
    accessibilityLabel: 'Trả lời Đúng',
  },
  {
    label: 'Sai',
    value: false,
    backgroundColor: COLORS.falseRed,
    pressedColor: COLORS.falseRedPressed,
    accessibilityLabel: 'Trả lời Sai',
  },
] as const;

/**
 * Main Lab 6 Quizzler screen displaying sequential true/false questions,
 * Đúng/Sai action buttons, and the ordered scoreKeeper icon row.
 */
export function QuizScreen() {
  const quizBrain = useMemo(() => new QuizBrain(QUIZ_QUESTIONS), []);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [scoreKeeper, setScoreKeeper] = useState<boolean[]>([]);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  const insets = useSafeAreaInsets();
  const [fadeAnim] = useState(() => new Animated.Value(1));

  const totalQuestions = quizBrain.getTotalQuestions();
  const currentQuestionText = quizBrain.getQuestionText(questionIndex);
  const correctCount = scoreKeeper.filter(Boolean).length;
  const progressPercent = ((questionIndex + 1) / totalQuestions) * 100;

  const animateQuestionTransition = useCallback(() => {
    fadeAnim.stopAnimation();
    fadeAnim.setValue(0.25);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const checkAnswer = useCallback(
    (userPickedAnswer: boolean) => {
      if (isQuizFinished) {
        return;
      }

      const isCorrect =
        userPickedAnswer === quizBrain.getCorrectAnswer(questionIndex);

      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(
          isCorrect
            ? Haptics.NotificationFeedbackType.Success
            : Haptics.NotificationFeedbackType.Error
        ).catch(() => {});
      }

      setScoreKeeper((prev) => [...prev, isCorrect]);

      if (quizBrain.isFinished(questionIndex)) {
        setIsQuizFinished(true);
        return;
      }

      setQuestionIndex(quizBrain.getNextIndex(questionIndex));
      animateQuestionTransition();
    },
    [animateQuestionTransition, isQuizFinished, questionIndex, quizBrain]
  );

  const handleRestart = useCallback(() => {
    setQuestionIndex(0);
    setScoreKeeper([]);
    setIsQuizFinished(false);
    animateQuestionTransition();
  }, [animateQuestionTransition]);

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: Math.max(insets.top, 12),
          paddingBottom: Math.max(insets.bottom, 16),
          paddingLeft: Math.max(insets.left, 18),
          paddingRight: Math.max(insets.right, 18),
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <View style={styles.brandBadge}>
            <MaterialIcons name="quiz" size={16} color={COLORS.trueGreen} />
            <Text style={styles.brandText}>Quizzler</Text>
          </View>
          <View style={styles.progressBadge}>
            <Text style={styles.progressText}>
              Câu {questionIndex + 1} / {totalQuestions}
            </Text>
          </View>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>
      </View>

      <View style={styles.questionArea}>
        <Animated.Text style={[styles.questionText, { opacity: fadeAnim }]}>
          {currentQuestionText}
        </Animated.Text>
      </View>

      <View style={styles.actionsArea}>
        {ANSWER_OPTIONS.map((option) => (
          <AnswerButton
            key={option.label}
            label={option.label}
            backgroundColor={option.backgroundColor}
            pressedColor={option.pressedColor}
            accessibilityLabel={option.accessibilityLabel}
            disabled={isQuizFinished}
            onPress={() => checkAnswer(option.value)}
          />
        ))}
      </View>

      <ScoreKeeperRow results={scoreKeeper} />

      <QuizSummaryModal
        visible={isQuizFinished}
        correctCount={correctCount}
        totalQuestions={totalQuestions}
        results={scoreKeeper}
        onRestart={handleRestart}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'space-between',
  },
  header: {
    gap: 10,
    paddingTop: 4,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  progressBadge: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  progressText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  progressTrack: {
    height: 3,
    borderRadius: 999,
    backgroundColor: COLORS.surface,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: COLORS.trueGreen,
  },
  questionArea: {
    flex: 5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  questionText: {
    color: COLORS.textPrimary,
    fontSize: 25,
    lineHeight: 35,
    fontWeight: '500',
    textAlign: 'center',
  },
  actionsArea: {
    flex: 2,
    justifyContent: 'center',
  },
});
