export type ImpactInputs = { capacity: number; decline: number; value: number; days: number }
export const impactDefaults: ImpactInputs = { capacity: 1000, decline: 18, value: 0.65, days: 30 }
export function calculateImpact(input: ImpactInputs) {
  const { capacity, decline, value, days } = input
  if (![capacity, decline, value, days].every(Number.isFinite) || capacity < 0 || capacity > 10000000 || decline < 0 || decline > 100 || value < 0 || value > 10000 || days < 1 || days > 3650 || !Number.isInteger(days)) return null
  const dailyLoss = capacity * decline / 100
  return { dailyLoss, totalLoss: dailyLoss * days, grossValue: dailyLoss * days * value, remaining: capacity - dailyLoss }
}
