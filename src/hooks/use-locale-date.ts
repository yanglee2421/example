import dayjs from "dayjs";
import React from "react";
import { animationFrames } from "rxjs";

export const useLocaleDate = () => {
  return React.useSyncExternalStore(
    (f) => {
      const subscription = animationFrames().subscribe(f);
      return () => subscription.unsubscribe();
    },
    () => getDateString(),
  );
};

const getDateString = () => {
  return dayjs().format("YYYY-MM-DD");
};
