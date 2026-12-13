import type { Activity, ActivityDraft } from "@/types"

export type ActivityActions =
  | { type: "SAVE_ACTIVITY", payload: ActivityDraft }
  | { type: "REMOVE_ACTIVITY", payload: Activity["id"] }
  | { type: "SAVE_EDITNG_ACTIVITY_ID", payload: Activity["id"] }
  | { type: "RESET_APP" }

export type ActivityState = {
  activities: Activity[]
  editingActivityId: string
}

const getLocalStorageActivities = (): Activity[] => {
  const activitiesLS = localStorage.getItem("activities")
  return activitiesLS ? JSON.parse(activitiesLS) : []
}

export const INITIAL_STATE: ActivityState = {
  activities: getLocalStorageActivities(),
  editingActivityId: ""
}

export const activityReducer = (
  state: ActivityState = INITIAL_STATE, 
  action: ActivityActions
) => {
  if (action.type === "SAVE_ACTIVITY") {
    let updatedActivities: Activity[] = []
    if (state.editingActivityId) {
      updatedActivities = state.activities.map(activity => 
        activity.id === state.editingActivityId
        ? { ...activity, ...action.payload }
        : activity
      )
    } else {
      const activity: Activity = {
        ...action.payload,
        id: crypto.randomUUID()
      }
      updatedActivities = [...state.activities, activity]
    }
    return {
      ...state,
      activities: updatedActivities
    }
  }
  if (action.type === "REMOVE_ACTIVITY") {
    return {
      ...state,
      activities: state.activities.filter(activity => activity.id !== action.payload),
      editingActivityId: ""
    }
  }
  if (action.type === "SAVE_EDITNG_ACTIVITY_ID") {
    return {
      ...state,
      editingActivityId: action.payload
    }
  }
  if (action.type === "RESET_APP") {
    return {
      ...state,
      activities: [],
      editingActivity: ""
    }
  }
  return state
}