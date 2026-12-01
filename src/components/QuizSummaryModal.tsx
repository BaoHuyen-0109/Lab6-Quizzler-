import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { COLORS } from '../constants/theme';
import { ScoreKeeperRow } from './ScoreKeeperRow';

interface QuizSummaryModalProps {
  visible: boolean;
  correctCount: number;
  totalQuestions: number;
  results: readonly boolean[];
  onRestart: () => void;
}

function getFeedbackMessage(correctCount: number, totalQuestions: number): string {
  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  if (ratio === 1) {
    return 'Xuất sắc! Bạn đã trả lời đúng tất cả các câu hỏi.';
  }
  if (ratio >= 0.75) {
    return 'Rất tốt! Kiến thức của bạn thật ấn tượng.';
  }
  if (ratio >= 0.5) {
    return 'Khá tốt! Hãy thử lại để đạt điểm tuyệt đối nhé.';
  }
  return 'Cố gắng hơn nhé! Bấm chơi lại để thử sức lần nữa.';
}

/**
 * Completion modal shown after the final question before restarting the quiz.
 */
export function QuizSummaryModal({
  visible,
  correctCount,
  totalQuestions,
  results,
  onRestart,
}: QuizSummaryModalProps) {
  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onRestart}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <MaterialIcons name="emoji-events" size={38} color={COLORS.gold} />
          </View>

          <Text style={styles.title}>Hoàn thành!</Text>

          <Text style={styles.scoreText}>
            {correctCount} / {totalQuestions}
          </Text>
          <Text style={styles.percentText}>{percentage}% chính xác</Text>

          <Text style={styles.feedbackText}>
            {getFeedbackMessage(correctCount, totalQuestions)}
          </Text>

          <View style={styles.historyBox}>
            <ScoreKeeperRow results={results} iconSize={20} />
          </View>

          <Pressable
            onPress={onRestart}
            accessibilityRole="button"
            accessibilityLabel="Chơi lại từ đầu"
            style={({ pressed }) => [
              styles.restartButton,
              pressed && styles.restartButtonPressed,
            ]}
          >
            <MaterialIcons name="replay" size={20} color={COLORS.textPrimary} />
            <Text style={styles.restartLabel}>Chơi lại</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.modalBackdrop,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    paddingHorizontal: 24,
    paddingVertical: 28,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 10,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#363326',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  scoreText: {
    color: COLORS.trueGreen,
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  percentText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
    marginBottom: 12,
  },
  feedbackText: {
    color: COLORS.textPrimary,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 16,
  },
  historyBox: {
    width: '100%',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  restartButton: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.trueGreen,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  restartButtonPressed: {
    backgroundColor: COLORS.trueGreenPressed,
    transform: [{ scale: 0.98 }],
  },
  restartLabel: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '700',
  },
});
