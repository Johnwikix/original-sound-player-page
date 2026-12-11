import { computed, type ComputedRef } from 'vue'
import { useI18n } from 'vue-i18n'

/**
 * 读取语言文件中的字符串数组消息。
 *
 * vue-i18n 的 t() 面向单条字符串消息，遇到数组值时会退回键名，
 * 直接 v-for 会把键名逐字符渲染出来。数组消息需要先用 tm() 取出
 * 原始消息列表，再用 rt() 逐条解析。
 */
export function useMessageList(key: string): ComputedRef<string[]> {
  const { tm, rt } = useI18n()

  return computed(() => {
    const raw = tm(key) as unknown
    if (!Array.isArray(raw)) return []
    return raw.map((item) => rt(item as Parameters<typeof rt>[0]))
  })
}
