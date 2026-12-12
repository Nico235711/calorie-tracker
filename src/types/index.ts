export type Category = {
  id: number
  name: string
}

export type ActivityDraft = {
  category: number
  name: string
  calories: number
}

export type Activity = ActivityDraft & {
  id: string
}