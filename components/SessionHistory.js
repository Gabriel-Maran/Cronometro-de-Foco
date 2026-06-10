import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

function pad(n) {
  return String(n).padStart(2, '0');
}

function formatTime(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function SessionHistory({ sessions }) {
  if (!sessions.length) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sessões concluídas</Text>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {[...sessions].reverse().map((s) => (
          <View key={s.id} style={styles.row}>
            <View style={styles.dot} />
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>
                {s.taskName || 'Sem nome'}
              </Text>
              <Text style={styles.meta}>
                {s.durationMinutes} min · {formatTime(s.completedAt)}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 8,
  },
  header: {
    fontSize: 11,
    color: COLORS.textDim,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  scroll: {
    maxHeight: 160,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceAlt,
    gap: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
  },
  info: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
  },
  meta: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginLeft: 8,
  },
});
