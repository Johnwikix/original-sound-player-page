export type FaqLink = { label: string; labelEn: string; url: string }

export type FaqItem = {
  id: number
  question: string
  questionEn: string
  steps: string[]
  stepsEn: string[]
  links?: FaqLink[]
  note?: string
  noteEn?: string
}
