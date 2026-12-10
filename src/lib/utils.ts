export const hexToUtf8 = (hex: string) => {
  let result = "";

  for (let i = 0; i < hex.length; i++) {
    const code = hex.substring(i, i + 2);
    result += String.fromCharCode(Number.parseInt(code, 16));
  }

  return result;
};

export const gridSize = (
  totalWidth: number,
  columns: number,
  span: number,
  spacing: number,
) => {
  const perColSize = totalWidth / columns;
  const preSpacing = spacing / columns;
  const spanSize = perColSize * span;
  const restSpan = columns - span;

  return spanSize - restSpan * preSpacing;
};
