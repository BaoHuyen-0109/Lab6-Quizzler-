import React from 'react';
import { StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { COLORS } from '../constants/theme';

interface ScoreKeeperRowProps {
  results: readonly boolean[];
  iconSize?: number;
}

/**
 * Displays the ordered row of check/close icons representing user answer history.
 */
export function ScoreKeeperRow({ results, iconSize = 24 }: ScoreKeeperRowProps) {
  return (
    <View
      style={styles.row}
      accessibilityLabel={`Kết quả đã trả lời: ${results.filter(Boolean).length} đúng trên ${results.length} câu`}
    >
      {results.map((isCorrect, index) => (
        <MaterialIcons
          key={`${index}-${isCorrect ? 'ok' : 'err'}`}
          name={isCorrect ? 'check' : 'close'}
          size={iconSize}
          color={isCorrect ? COLORS.trueGreen : COLORS.falseRed}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    minHeight: 32,
    paddingTop: 6,
    gap: 4,
  },
});
