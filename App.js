import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";

import { COLORS } from "./constants/theme";
import { useTimer, TIMER_STATUS } from "./hooks/useTimer";
import { ProgressRing } from "./components/ProgressRing";
import { DurationPicker } from "./components/DurationPicker";
import { TaskInput } from "./components/TaskInput";
import { TimerControls } from "./components/TimerControls";
import { SessionHistory } from "./components/SessionHistory";

export default function App() {
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [taskName, setTaskName] = useState("");
  const [sessions, setSessions] = useState([]);

  const handleComplete = useCallback(() => {
    setSessions((prev) => [
      ...prev,
      {
        id: Date.now(),
        taskName: taskName.trim(),
        durationMinutes,
        completedAt: new Date(),
      },
    ]);
  }, [taskName, durationMinutes]);

  const { progress, display, status, start, pause, resume, cancel, reset } =
    useTimer({
      durationMinutes,
      onComplete: handleComplete,
    });

  const isActive =
    status === TIMER_STATUS.RUNNING || status === TIMER_STATUS.PAUSED;
  const isDone = status === TIMER_STATUS.DONE;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.appTitle}>FocusTimer</Text>

            <View style={styles.ringWrap}>
              <ProgressRing
                progress={progress}
                display={display}
                taskName={isActive || isDone ? taskName.trim() : ""}
                status={status}
              />
            </View>

            <View style={styles.card}>
              <Text style={styles.cardLabel}>Duração</Text>
              <DurationPicker
                value={durationMinutes}
                onChange={setDurationMinutes}
                disabled={isActive}
              />
            </View>

            <View style={styles.inputWrap}>
              <TaskInput
                value={taskName}
                onChange={setTaskName}
                disabled={isActive || isDone}
              />
            </View>

            <TimerControls
              status={status}
              onStart={start}
              onPause={pause}
              onResume={resume}
              onCancel={cancel}
              onReset={reset}
            />

            <View style={styles.historyWrap}>
              <SessionHistory sessions={sessions} />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: "center",
    gap: 24,
  },
  appTitle: {
    fontSize: 13,
    color: COLORS.textDim,
    letterSpacing: 2.5,
    textTransform: "uppercase",
    alignSelf: "flex-start",
  },
  ringWrap: {
    marginVertical: 8,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    width: "100%",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
  },
  cardLabel: {
    fontSize: 11,
    color: COLORS.textDim,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    alignSelf: "flex-start",
  },
  inputWrap: {
    width: "100%",
  },
  historyWrap: {
    width: "100%",
    marginTop: 8,
  },
});
