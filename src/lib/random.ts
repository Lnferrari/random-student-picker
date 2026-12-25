export function randomItem<T>(items: ArrayLike<T>): T | undefined {
  return items[Math.floor(Math.random() * items.length)]
}

/** Like randomItem, but avoids repeating the previous item unless it is the only one. */
export function randomOtherItem<T>(items: readonly T[], previous: T | undefined): T | undefined {
  return randomItem(items.filter((item) => item !== previous)) ?? randomItem(items)
}
