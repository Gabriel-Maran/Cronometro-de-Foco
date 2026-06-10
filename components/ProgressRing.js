import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { COLORS, RING } from '../constants/theme';

export function ProgressRing({ progress, display, taskName, status }) {
  const { size, strokeWidth, radius, circumference } = RING;
  const center = size / 2;
  const dashOffset = circumference * (1 - progress);

  const isDone = status === 'done';
  const ringColor = isDone ? COLORS.success : COLORS.accent;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={isDone ? '#4ECBA4' : '#A89AF9'} stopOpacity="1" />
            <Stop offset="100%" stopColor={isDone ? '#36A882' : '#7C6AF7'} stopOpacity="1" />
          </LinearGradient>
        </Defs>

        {/* Track */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={COLORS.surfaceAlt}
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke="url(#ringGrad)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${center}, ${center}`}
        />
      </Svg>

      <View style={[styles.inner, { width: size, height: size }]}>
        {taskName ? (
          <Text style={styles.taskName} numberOfLines={1}>
            {taskName}
          </Text>
        ) : null}
        <Text style={[styles.time, isDone && { color: COLORS.success }]}>{display}</Text>
        {isDone && <Text style={styles.doneLabel}>concluído</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  taskName: {
    fontSize: 13,
    color: COLORS.textMuted,
    letterSpacing: 0.5,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  time: {
    fontSize: 52,
    fontVariant: ['tabular-nums'],
    color: COLORS.text,
    fontWeight: '300',
    letterSpacing: 2,
  },
  doneLabel: {
    marginTop: 6,
    fontSize: 12,
    color: COLORS.success,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});
