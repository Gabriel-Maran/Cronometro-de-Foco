import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';
import { TIMER_STATUS } from '../hooks/useTimer';

export function TimerControls({ status, onStart, onPause, onResume, onCancel, onReset }) {
  if (status === TIMER_STATUS.DONE) {
    return (
      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, styles.btnAccent]} onPress={onReset} activeOpacity={0.8}>
          <Text style={styles.btnAccentText}>Nova sessão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (status === TIMER_STATUS.IDLE) {
    return (
      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, styles.btnAccent]} onPress={onStart} activeOpacity={0.8}>
          <Text style={styles.btnAccentText}>Iniciar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (status === TIMER_STATUS.RUNNING) {
    return (
      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={onCancel} activeOpacity={0.7}>
          <Text style={styles.btnGhostText}>Cancelar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnAccent]} onPress={onPause} activeOpacity={0.8}>
          <Text style={styles.btnAccentText}>Pausar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (status === TIMER_STATUS.PAUSED) {
    return (
      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={onCancel} activeOpacity={0.7}>
          <Text style={styles.btnGhostText}>Cancelar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnAccent]} onPress={onResume} activeOpacity={0.8}>
          <Text style={styles.btnAccentText}>Retomar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 100,
    minWidth: 120,
    alignItems: 'center',
  },
  btnAccent: {
    backgroundColor: COLORS.accent,
  },
  btnAccentText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  btnGhost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.textDim,
  },
  btnGhostText: {
    color: COLORS.textMuted,
    fontSize: 16,
    fontWeight: '500',
  },
});
