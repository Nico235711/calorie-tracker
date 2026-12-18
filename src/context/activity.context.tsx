import { activityReducer, INITIAL_STATE, type ActivityActions, type ActivityState } from '@/reducers/activity.reducer';
import { createContext, useEffect, useReducer, type ActionDispatch, type PropsWithChildren } from 'react';

type ActivityType = {
  state: ActivityState
  dispatch: ActionDispatch<[actions: ActivityActions]>
};

export const ActivityContext = createContext({} as ActivityType);

export const ActivityProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(activityReducer, INITIAL_STATE)
  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(state.activities))
  }, [state.activities]);
  const value = {
    state,
    dispatch
  }
  return (
    <ActivityContext value={value}>
      {children}
    </ActivityContext>
  );
};