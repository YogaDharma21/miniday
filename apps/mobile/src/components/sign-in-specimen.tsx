import React, { useContext, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StatusBar,
  Text,
  View,
} from "react-native";
import { SafeAreaInsetsContext } from "react-native-safe-area-context";
import { buildAuthSpecimenDates } from "../lib/auth-specimen";
import { DayStitchMark } from "./daystitch-mark";

interface SignInSpecimenProps {
  isSubmitting: boolean;
  onSignIn: () => void;
  nowDate?: Date;
}

const FALLBACK_INSETS = {
  top: Platform.OS === "android" ? (StatusBar.currentHeight ?? 16) : 16,
  bottom: 20,
  left: 0,
  right: 0,
};

export function SignInSpecimen({
  isSubmitting,
  onSignIn,
  nowDate,
}: SignInSpecimenProps) {
  const insets = useContext(SafeAreaInsetsContext) ?? FALLBACK_INSETS;
  const [taskDone, setTaskDone] = useState(false);
  const specimen = buildAuthSpecimenDates(nowDate);

  const toggleSampleTask = () => {
    setTaskDone((prev) => !prev);
  };

  return (
    <View testID="sign-in-view" className="flex-1 bg-background">
      {/* Top bar */}
      <View
        className="bg-background border-b border-border px-5 pb-3 flex-row items-center justify-between"
        style={{ paddingTop: Math.max(insets.top, 16) + 4 }}
      >
        <View className="flex-row items-center gap-2.5">
          <DayStitchMark size={22} />
          <Text className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
            DAYSTITCH
          </Text>
        </View>
        <Text
          className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground"
          style={{ fontVariant: ["tabular-nums"] }}
        >
          {specimen.topMeta}
        </Text>
      </View>

      {/* Month Banner */}
      <View className="bg-card border-b border-border px-5 py-4 relative overflow-hidden justify-center">
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            right: 20,
            top: 0,
            bottom: 0,
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              fontSize: 60,
              fontWeight: "700",
              color: "rgba(244, 244, 242, 0.045)",
              fontVariant: ["tabular-nums"],
            }}
          >
            {specimen.monthNumber}
          </Text>
        </View>

        <Text
          className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground"
          style={{ fontVariant: ["tabular-nums"] }}
        >
          {specimen.year} · 2 ENTRIES
        </Text>
        <Text className="mt-0.5 text-[22px] font-semibold tracking-[-0.02em] text-foreground">
          {specimen.monthName}
        </Text>
      </View>

      {/* Timeline Specimen */}
      <View className="flex-1 overflow-hidden bg-background">
        {/* Prior week hairline */}
        <View className="px-5 py-2 border-b border-border-subtle flex-row items-center justify-between">
          <Text
            className="text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle-foreground"
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {specimen.prevWeek}
          </Text>
        </View>

        {/* Current week hairline */}
        <View className="px-5 py-2.5 border-b border-border-subtle flex-row items-center justify-between">
          <Text
            className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {specimen.curWeek}
          </Text>
          <View className="rounded-full bg-surface border border-border px-2.5 py-0.5">
            <Text className="text-[10px] font-medium text-muted-foreground">
              2 entries
            </Text>
          </View>
        </View>

        {/* Active Today Day row */}
        <View className="flex-row px-5">
          <View className="w-[40px] items-center pt-3">
            <Text className="text-[9px] font-semibold uppercase tracking-[0.14em] text-mineral-amber">
              {specimen.today.weekday}
            </Text>
            <Text
              className="mt-0.5 text-[17px] font-semibold leading-tight text-foreground"
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {specimen.today.day}
            </Text>
            <View className="mt-1.5 h-5 w-5 rounded-full border border-border bg-surface items-center justify-center">
              <Text className="text-[11px] font-medium text-muted-foreground">
                +
              </Text>
            </View>
            <View className="mt-1.5 flex-1 w-[1px] bg-border" />
          </View>

          <View className="flex-1 pl-3.5 pt-3 pb-3">
            <View className="rounded-xl border border-border bg-card p-3 mb-2">
              <Text className="text-[13px] font-medium text-foreground">
                Design review
              </Text>
              <Text
                className="mt-0.5 text-[11px] text-muted-foreground"
                style={{ fontVariant: ["tabular-nums"] }}
              >
                10-10:30 AM · Studio
              </Text>
            </View>

            <View
              className={`rounded-xl border border-border bg-card p-3 flex-row items-center gap-3 ${
                taskDone ? "opacity-75" : ""
              }`}
            >
              <Pressable
                testID="specimen-task-toggle"
                onPress={toggleSampleTask}
                hitSlop={10}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: taskDone }}
                accessibilityLabel="Toggle Ship release build"
                className={`h-5 w-5 rounded-full border items-center justify-center active:scale-95 ${
                  taskDone
                    ? "border-mineral-emerald bg-mineral-emerald-tint"
                    : "border-border bg-surface-inset"
                }`}
              >
                {taskDone ? (
                  <Text className="text-[11px] font-semibold text-mineral-emerald">
                    ✓
                  </Text>
                ) : null}
              </Pressable>

              <View className="flex-1">
                <Text
                  className={`text-[13px] font-medium ${
                    taskDone
                      ? "line-through text-muted-foreground"
                      : "text-foreground"
                  }`}
                >
                  Ship release build
                </Text>
                <Text className="mt-0.5 text-[11px] text-muted-foreground">
                  Mobile auth polish
                </Text>
              </View>

              <Pressable
                testID="specimen-task-arrow"
                onPress={toggleSampleTask}
                hitSlop={6}
                accessibilityRole="button"
                accessibilityLabel="Inspect Ship release build"
                className="h-7 w-7 rounded-lg border border-border bg-surface items-center justify-center active:scale-95"
              >
                <Text className="text-xs font-medium text-muted-foreground">
                  →
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Two trailing empty day rows on the same continuous spine */}
        {specimen.trailingDays.map((day) => (
          <View
            key={`${day.weekday}-${day.day}`}
            className="flex-row px-5 border-t border-border-subtle"
          >
            <View className="w-[40px] items-center pt-2">
              <View className="h-1.5 w-[1px] bg-border mb-1" />
              <Text className="text-[9px] font-semibold uppercase tracking-[0.14em] text-subtle-foreground">
                {day.weekday}
              </Text>
              <Text
                className="mt-0.5 text-[15px] font-semibold leading-tight text-muted-foreground"
                style={{ fontVariant: ["tabular-nums"] }}
              >
                {day.day}
              </Text>
              <View className="mt-1 flex-1 min-h-[10px] w-[1px] bg-border" />
            </View>

            <View className="flex-1 pl-3.5 py-3 justify-center">
              <Text className="text-xs text-subtle-foreground">
                No entries
              </Text>
            </View>
          </View>
        ))}

        {/* Next week hairline */}
        <View className="px-5 py-2 border-t border-b border-border-subtle flex-row items-center">
          <Text
            className="text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle-foreground"
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {specimen.nextWeek}
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View
        className="bg-background border-t border-border px-5 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 20) }}
      >
        <Text className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mineral-amber">
          DAYSTITCH
        </Text>
        <Text className="mt-1 mb-4 text-[26px] font-semibold tracking-[-0.03em] text-foreground">
          One continuous timeline
        </Text>

        <Pressable
          testID="sign-in-button"
          onPress={onSignIn}
          disabled={isSubmitting}
          accessibilityRole="button"
          accessibilityLabel="Continue with Google"
          className="h-[52px] rounded-xl bg-[#f2f1ec] px-4 flex-row items-center justify-between active:opacity-90 disabled:opacity-60"
        >
          {isSubmitting ? (
            <View className="flex-row items-center gap-2.5">
              <ActivityIndicator size="small" color="#0a0a0b" />
              <Text className="text-[15px] font-semibold text-[#0a0a0b]">
                Connecting
              </Text>
            </View>
          ) : (
            <>
              <View className="flex-row items-center gap-3">
                <View className="h-6 w-6 rounded-full bg-[#0a0a0b]/10 items-center justify-center">
                  <Text className="text-[13px] font-bold text-[#0a0a0b]">
                    G
                  </Text>
                </View>
                <Text className="text-[15px] font-semibold text-[#0a0a0b]">
                  Continue with Google
                </Text>
              </View>
              <Text className="text-[16px] font-semibold text-[#0a0a0b]">
                →
              </Text>
            </>
          )}
        </Pressable>
      </View>
    </View>
  );
}
