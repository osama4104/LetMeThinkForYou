export const getRandomItem = <T>(list: readonly T[]): T => {
   return list[Math.floor(Math.random() * list.length)];
};

export const getNonRepeatingRandom = <T>(
   list: readonly T[],
   lastValue: T | null
): T => {
   if (list.length === 1) return list[0];

   let random = getRandomItem(list);

   while (random === lastValue) {
      random = getRandomItem(list);
   }

   return random;
};

export const generateSnark = (
   list: readonly string[],
   lastSnark: string | null
) => {
   return getNonRepeatingRandom(list, lastSnark);
};
