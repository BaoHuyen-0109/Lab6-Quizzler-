import React, { useState } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { COLORS } from '../constants/theme';

interface AnswerButtonProps {
  label: string;
  backgroundColor: string;
  pressedColor: string;
  disabled?: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
}

/**
 * Full-width true/false action button with subtle press feedback.
 */
export function AnswerButton({
  label,
  backgroundColor,
  pressedColor,
  disabled = false,
  onPress,
  accessibilityLabel,
}: AnswerButtonProps) {
  const [scaleAnim] = useState(() => new Animated.Value(1));

  const animateScale = (toValue: number) => {
    Animated.spring(scaleAnim, {
      toValue,
      useNativeDriver: true,
      speed: 40,
      bounciness: 0,
    }).start();
  };

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => animateScale(0.97)}
        onPressOut={() => animateScale(1)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? pressedColor : backgroundColor },
          disabled && styles.disabled,
        ]}
      >
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingVertical: 8,
  },
  button: {
    flex: 1,
    minHeight: 56,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  disabled: {
    opacity: 0.6,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
