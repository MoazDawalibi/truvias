const integer = new Intl.NumberFormat('en-US')

/** Western digits with thousands separators, used for every price and figure on the site. */
export function formatNumber(value: number, decimals = 0): string {
  return decimals > 0 ? value.toFixed(decimals) : integer.format(Math.round(value))
}
