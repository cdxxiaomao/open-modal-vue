/**
 * 深度合并多个对象到目标对象
 * @param target 目标对象
 * @param sources 源对象数组
 * @returns 合并后的对象
 */
export function deepMerge<T extends Record<string, any>> (
  target: T,
  ...sources: Array<Partial<T> | null | undefined>
): T {
  if (!target || typeof target !== 'object') {
    throw new TypeError('Target must be an object')
  }

  for (const source of sources) {
    // 跳过null或undefined源对象
    if (source == null) continue

    for (const key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        const targetValue = target[key]
        const sourceValue = source[key]

        // 处理不同数据类型的情况
        if (sourceValue === null || sourceValue === undefined) {
          // 保留目标值，不覆盖为null/undefined
          continue
        } else if (Array.isArray(sourceValue)) {
          // 数组处理：完全替换而不是合并
          target[key] = [...sourceValue] as any
        } else if (isObject(sourceValue) && isObject(targetValue)) {
          // 对象递归合并
          target[key] = deepMerge(
            Object.prototype.hasOwnProperty.call(target, key)
              ? targetValue
              : {} as any,
            sourceValue
          )
        } else {
          // 基本类型直接赋值
          target[key] = sourceValue
        }
      }
    }
  }

  return target
}

/**
 * 判断是否为普通对象（排除数组、null等）
 */
function isObject (value: any): value is Record<string, any> {
  return value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    !(value instanceof Date) &&
    !(value instanceof RegExp)
}
