import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export function TaskInput({ value, onChange, disabled }) {
  return (
    <TextInput
      style={[styles.input, disabled && styles.inputDisabled]}
      value={value}
      onChangeText={onChange}
      placeholder="Nome da tarefa (opcional)"
      placeholderTextColor={COLORS.textDim}
      editable={!disabled}
      maxLength={40}
      returnKeyType="done"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 13,
    color: COLORS.text,
    fontSize: 15,
    borderWidth: 1,
    borderColor: COLORS.textDim,
    width: '100%',
  },
  inputDisabled: {
    opacity: 0.4,
  },
});
