export * from './is'
export * from './mergeObject'

// 生成随机字符串
export function randomString (num?: number): string {
  const e = num || 8
  const t = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  const a = t.length
  let n = ''
  for (let i = 0; i < e; i++) n += t.charAt(Math.floor(Math.random() * a))
  return n
}

/**
 * 转换为数字
 * @param str
 */
export function extractAndParseNumber (str: number | string) {
  const numberMatch = str.toString().match(/\d+/)

  if (numberMatch) {
    return parseInt(numberMatch[0], 10)
  }

  return 0
}

/**
 * 深度排除对象中的部分key
 * @param obj - 源对象
 * @param keys - 需要排除的key数组
 * @returns 排除指定key后的新对象
 */
export function omit<T extends Record<string, any>> (obj: T, keys: string[]): Partial<T> {
  if (!obj || typeof obj !== 'object') {
    return obj
  }

  // 处理数组情况
  if (Array.isArray(obj)) {
    return obj.map(item => omit(item, keys)) as any
  }

  const result: Record<string, any> = {}

  for (const [key, value] of Object.entries(obj)) {
    // 跳过需要排除的key
    if (keys.includes(key)) {
      continue
    }

    // 递归处理嵌套对象
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      result[key] = omit(value, keys)
    } else {
      result[key] = value
    }
  }

  return result as Partial<T>
}
