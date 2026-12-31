const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatUSD(value: number) {
  return usd.format(value)
}

export function formatAge(weeks: number) {
  if (weeks < 16) return `${weeks} weeks`
  const months = Math.floor(weeks / 4.345)
  return `${months} months`
}
