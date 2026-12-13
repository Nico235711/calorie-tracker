import { ActivityList } from "@/components/ActivityList";
import { CalorieTracker } from "@/components/CalorieTracker";
import { Form } from "@/components/Form";
import { activityReducer, INITIAL_STATE } from "@/reducers/activity.reducer";
import { useEffect, useReducer } from "react";

export function App() {
  const [state, dispatch] = useReducer(activityReducer, INITIAL_STATE)
  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(state.activities))
  }, [state.activities]);
  const resetAppAction = () => dispatch({ type: "RESET_APP" })
  return (
    <>
      <header className="bg-lime-600 p-5">
        <div className="max-w-5xl mx-auto flex flex-col gap-5 md:flex-row md:justify-between items-center">
          <h1 className="text-3xl font-bold text-white">Contador de calorías</h1>
          <button
            type="button"
            className="bg-slate-900 text-white text-lg rounded-md py-1 px-5 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={state.activities.length === 0}
            onClick={resetAppAction}
          >Resetear App</button>
        </div>
      </header>
      <section className="bg-lime-500 py-20 px-5">
        <Form state={state} dispatch={dispatch} />
      </section>
      <section className="bg-slate-900 py-10 px-5">
        <CalorieTracker activities={state.activities} />
      </section>
      <section className="py-10 px-5">
        <h2 className="text-center font-bold text-2xl my-5">Mis Actividades</h2>
        {state.activities.length === 0 ? (
          <p className="text-lg text-center">No hay actividades</p>
        ) : (
          <div className="space-y-5 max-h-136 overflow-y-auto">
            <ActivityList activities={state.activities} dispatch={dispatch} />
          </div>
        )}
      </section>
    </>
  )
}
