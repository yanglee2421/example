import React from "react";
import { Keyboard } from "react-native";
import { Observable, merge } from "rxjs";

const keyboardDidShow$ = new Observable<unknown>((s) => {
  const subscription = Keyboard.addListener("keyboardDidShow", () => {
    s.next(null);
  });

  return () => {
    subscription.remove();
  };
});

const keyboardDidHide$ = new Observable<unknown>((s) => {
  const subscription = Keyboard.addListener("keyboardDidHide", () => {
    s.next(null);
  });

  return () => {
    subscription.remove();
  };
});

const keyboardChange$ = merge(keyboardDidShow$, keyboardDidHide$);

export const useKeyboardVisible = () => {
  return React.useSyncExternalStore(
    (f) => {
      const subscription = keyboardChange$.subscribe(f);
      return () => subscription.unsubscribe();
    },
    () => Keyboard.isVisible(),
  );
};

export const useKeyboardHeight = () => {
  return React.useSyncExternalStore(
    (f) => {
      const subscription = keyboardChange$.subscribe(f);
      return () => subscription.unsubscribe();
    },
    () => Keyboard.metrics()?.height || 0,
  );
};
