export const clamp = (val: number, min: number, max: number) => {
  "worklet";
  return Math.min(max, Math.max(min, val));
};

export const isClamped = (val: number, min: number, max: number) => {
  "worklet";
  return Object.is(val, clamp(val, min, max));
};
