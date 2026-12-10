import dayjs from "dayjs";
import React from "react";
import { animationFrames } from "rxjs";

export const useLocaleTime = () => {
  return React.useSyncExternalStore(
    (f) => {
      const s = animationFrames().subscribe(f);
      return () => s.unsubscribe();
    },
    () => getTimeString(),
  );
};

const getTimeString = () => {
  return dayjs().format("HH:mm:ss");
};
