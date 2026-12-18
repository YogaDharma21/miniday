import React from "react";
import { View } from "react-native";

interface DayStitchMarkProps {
  size?: number;
}

const TOP_ROW_DOTS = ["#f4f4f2", "#d2bd93", "#f4f4f2"] as const;
const BOTTOM_ROW_DOTS = ["#a9bfa9", "#f4f4f2", "#a6b0bd"] as const;

export function DayStitchMark({ size = 22 }: DayStitchMarkProps) {
  const radius = Math.round(size * 0.27);
  const dotSize = Math.max(2, Math.round(size * 0.14));
  const dotGap = Math.max(1.5, Math.round(size * 0.1));

  return (
    <View
      testID="daystitch-mark"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: "#17181c",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.08)",
        alignItems: "center",
        justifyContent: "center",
        gap: dotGap,
      }}
    >
      <View style={{ flexDirection: "row", gap: dotGap }}>
        {TOP_ROW_DOTS.map((color, index) => (
          <View
            key={`top-${index}`}
            style={{
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: color,
            }}
          />
        ))}
      </View>
      <View style={{ flexDirection: "row", gap: dotGap }}>
        {BOTTOM_ROW_DOTS.map((color, index) => (
          <View
            key={`bottom-${index}`}
            style={{
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: color,
            }}
          />
        ))}
      </View>
    </View>
  );
}
