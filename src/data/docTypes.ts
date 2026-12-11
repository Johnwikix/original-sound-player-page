/**
 * 使用指南的共享类型与本地化解析。
 * Sincerus 的章节标题走 i18n 键（titleKey / introKey），
 * LightRhymes 的章节标题直接内联双语字段，两种写法在此统一解析。
 */

export type SettingItem = {
  name: string
  nameEn: string
  type: 'select' | 'toggle' | 'number' | 'slider' | 'text' | 'color' | 'shortcut' | 'radio'
  description: string
  descriptionEn: string
  options?: string[]
  optionsEn?: string[]
  range?: { min: number; max: number; step: number; unit?: string }
}

export type DocChapter = {
  key: string
  number: string
  icon: string
  titleKey?: string
  introKey?: string
  title?: string
  titleEn?: string
  intro?: string
  introEn?: string
  items: SettingItem[]
}

export type LocalizedChapter = DocChapter & {
  title: string
  intro: string
}

type Translate = (key: string) => string

/**
 * 只解析章节标题与导语；条目本身由 SettingItem 组件按语言取值。
 */
export const localizeChapter = (
  chapter: DocChapter,
  t: Translate,
  locale: string,
): LocalizedChapter => {
  const isEn = locale === 'en'
  const title = chapter.titleKey
    ? t(chapter.titleKey)
    : ((isEn ? chapter.titleEn : chapter.title) ?? chapter.title ?? '')
  const intro = chapter.introKey
    ? t(chapter.introKey)
    : ((isEn ? chapter.introEn : chapter.intro) ?? chapter.intro ?? '')

  return { ...chapter, title, intro }
}
