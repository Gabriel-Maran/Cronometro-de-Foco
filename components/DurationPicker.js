import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

export function DurationPicker({ value, onChange, disabled }) {
  const canDecrease = value > SIZES.minMinutes;
  const canIncrease = value < SIZES.maxMinutes;

  return (
    <View style={styles.row}>
      <TouchableOpacity
        onPress={() => canDecrease && onChange(value - SIZES.stepMinutes)}
        disabled={disabled || !canDecrease}
        style={[styles.btn, (disabled || !canDecrease) && styles.btnDisabled]}
        activeOpacity={0.7}
      >
        <Text style={[styles.btnText, (disabled || !canDecrease) && styles.btnTextDisabled]}>−</Text>
      </TouchableOpacity>

      <View style={styles.valueWrap}>
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.unit}>min</Text>
      </View>

      <TouchableOpacity
        onPress={() => canIncrease && onChange(value + SIZES.stepMinutes)}
        disabled={disabled || !canIncrease}
        style={[styles.btn, (disabled || !canIncrease) && styles.btnDisabled]}
        activeOpacity={0.7}
      >
        <Text style={[styles.btnText, (disabled || !canIncrease) && styles.btnTextDisabled]}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  btn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.accentDim,
  },
  btnDisabled: {
    borderColor: COLORS.textDim,
    backgroundColor: COLORS.surface,
  },
  btnText: {
    fontSize: 22,
    color: COLORS.accentLight,
    lineHeight: 26,
  },
  btnTextDisabled: {
    color: COLORS.textDim,
  },
  valueWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    minWidth: 70,
    justifyContent: 'center',
  },
  value: {
    fontSize: 28,
    color: COLORS.text,
    fontWeight: '500',
  },
  unit: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
});
