import "../../global.css";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { ClerkProvider, useAuth, useClerk } from "@clerk/expo";
import { resourceCache } from "@clerk/expo/resource-cache";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import { Slot, usePathname } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import * as WebBrowser from "expo-web-browser";
import { tokenCache } from "../utils/cache";
import { AuthGate } from "../components/auth-gate";

WebBrowser.maybeCompleteAuthSession();
void SplashScreen.preventAutoHideAsync();

const publishableKey =
  process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "pk_test_placeholder";
const convexUrl =
  process.env.EXPO_PUBLIC_CONVEX_URL ?? "https://placeholder.convex.cloud";

interface ClerkWithStatus {
  status?: string;
  on?: (event: string, cb: (status: string) => void) => void;
  off?: (event: string, cb: (status: string) => void) => void;
}

function ClerkErrorOverlay({ onRetry }: { onRetry: () => void }) {
  const clerk = useClerk() as unknown as ClerkWithStatus;
  const [failed, setFailed] = useState(clerk?.status === "error");

  useEffect(() => {
    setFailed(clerk?.status === "error");
    const handleStatus = (status: string) => {
      setFailed(status === "error");
    };
    clerk?.on?.("status", handleStatus);
    return () => {
      clerk?.off?.("status", handleStatus);
    };
  }, [clerk]);

  if (!failed) return null;

  return (
    <View className="absolute inset-0 z-50 items-center justify-center bg-background p-6">
      <View className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 items-center">
        <Image
          source={require("../../assets/images/splash-icon-dark.png")}
          style={{ width: 56, height: 56, marginBottom: 14 }}
          resizeMode="contain"
        />
        <Text className="text-xl font-bold text-foreground">
          Connection issue
        </Text>
        <Text className="mt-2 text-center text-sm text-muted-foreground">
          Could not connect to DayStitch authentication. Check your internet connection and try again.
        </Text>
        <Pressable
          onPress={onRetry}
          className="mt-6 w-full rounded-xl bg-foreground py-3.5 items-center active:opacity-90"
        >
          <Text className="font-semibold text-background">Retry</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function RootLayout() {
  const pathname = usePathname();
  const [retryKey, setRetryKey] = useState(0);

  const convex = useMemo(
    () =>
      new ConvexReactClient(convexUrl, {
        unsavedChangesWarning: false,
      }),
    []
  );

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync("#08090b");
    void SplashScreen.hideAsync();
  }, []);

  const handleRetry = useCallback(() => {
    setRetryKey((prev) => prev + 1);
  }, []);

  return (
    <View className="flex-1 bg-background">
      <ClerkProvider
        key={retryKey}
        publishableKey={publishableKey}
        tokenCache={tokenCache}
        __experimental_resourceCache={resourceCache}
      >
        <ClerkErrorOverlay onRetry={handleRetry} />
        <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
          {pathname === "/sso-callback" ? (
            <Slot />
          ) : (
            <AuthGate onRetry={handleRetry}>
              <Slot />
            </AuthGate>
          )}
        </ConvexProviderWithClerk>
      </ClerkProvider>
    </View>
  );
}
