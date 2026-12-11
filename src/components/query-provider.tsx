import {
  focusManager,
  onlineManager,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import * as ExpoNet from "expo-network";
import React from "react";
import { AppState, Platform } from "react-native";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 3,
      gcTime: 1000 * 60 * 5,

      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchOnWindowFocus: true,

      retry: 1,
      retryDelay(attemptIndex) {
        return Math.min(1000 * 2 ** attemptIndex, 1000 * 8);
      },
      networkMode: "online",
    },
    mutations: {
      networkMode: "online",
    },
  },
});

export const QueryProvider = (props: React.PropsWithChildren) => {
  useSyncOnline();
  useSyncFocus();

  return (
    <QueryClientProvider client={queryClient}>
      {props.children}
    </QueryClientProvider>
  );
};

const useSyncOnline = () => {
  const state = ExpoNet.useNetworkState();
  React.useEffect(() => {
    if (Platform.OS === "web") return;

    const isOnline = Boolean(state.isConnected && state.isInternetReachable);
    onlineManager.setOnline(isOnline);
  }, [state.isConnected, state.isInternetReachable]);
};

const useSyncFocus = () => {
  React.useEffect(() => {
    if (Platform.OS === "web") return;

    const subscription = AppState.addEventListener("change", (status) =>
      focusManager.setFocused(status === "active"),
    );

    return () => subscription.remove();
  }, []);
};
