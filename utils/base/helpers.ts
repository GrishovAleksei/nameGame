export const getRandomInt = (num: number) => Math.floor(Math.random() * num);

export const getRandomIndices = (n: number, length: number): number[] => {
  const result = new Set<number>();
  const safeAmount = Math.min(n, length);

  while (result.size < safeAmount) {
    result.add(getRandomInt(length));
  }

  return [...result];
};
