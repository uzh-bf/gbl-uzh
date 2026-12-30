export function summarizeRolls(rolls: readonly number[]) {
  const counts = [0, 0, 0, 0, 0, 0]
  let rejected = 0

  for (const roll of rolls) {
    if (!Number.isInteger(roll) || roll < 1 || roll > 6) {
      rejected++
      continue
    }
    const index = roll - 1
    counts[index] = (counts[index] ?? 0) + 1
  }

  return { counts, rejected }
}
