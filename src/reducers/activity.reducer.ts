import type { Activity, ActivityDraft } from "@/types"

export type ActivityActions =
  | { type: "SAVE_ACTIVITY", payload: ActivityDraft }
  | { type: "REMOVE_ACTIVITY", payload: Activity["id"] }

type ActivityState = {
  activities: Activity[]
}

const getLocalStorageActivities = (): Activity[] => {
  const activitiesLS = localStorage.getItem("activities")
  return activitiesLS ? JSON.parse(activitiesLS) : []
}

export const INITIAL_STATE: ActivityState = {
  activities: getLocalStorageActivities()
}

export const activityReducer = (
  state: ActivityState = INITIAL_STATE, 
  actions: ActivityActions
) => {
  if (actions.type === "SAVE_ACTIVITY") {
    const activity: Activity = {
      ...actions.payload,
      id: crypto.randomUUID()
    }
    return {
      ...state,
      activities: [...state.activities, activity]
    }
  }
  if (actions.type === "REMOVE_ACTIVITY") {
    return {
      ...state,
      activities: state.activities.filter(activity => activity.id !== actions.payload)
    }
  }
  return state
}