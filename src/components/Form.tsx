import { categories } from "@/data/db";
import type { ActivityActions, ActivityState } from "@/reducers/activity.reducer";
import type { ActivityDraft } from "@/types";
import { useEffect, useState, type ActionDispatch, type ChangeEvent, type SubmitEvent } from "react";

type FormProps = {
  state: ActivityState
  dispatch: ActionDispatch<[actions: ActivityActions]>
}

const INITIAL_ACTIVITY_STATE = {
  category: 1,
  name: "",
  calories: 0
}

export function Form({ state, dispatch }: FormProps) {
  const [activity, setActivity] = useState<ActivityDraft>(INITIAL_ACTIVITY_STATE)
  useEffect(() => {
    if (state.editingActivityId) {
      const activity = state.activities.find(activity => activity.id === state.editingActivityId)
      if (activity) setActivity(activity)
      return
    }
  setActivity(INITIAL_ACTIVITY_STATE)
  }, [state.editingActivityId]);
  const placeholderActivity = activity.category === 1 ? "Verduras, frutas, etc" : "Pesas, bici, etc"
  const handleChange = (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const isNumberField = ["calories", "category"].includes(e.target.id)
    setActivity({
      ...activity,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value
    })
  }
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    dispatch({ type: "SAVE_ACTIVITY", payload: activity})
    setActivity(INITIAL_ACTIVITY_STATE)
  }

  const isValidActivity = () => {
    return activity.name.trim() !== "" && activity.calories > 0
  }
  return (
    
      <form
        className="bg-white shadow rounded-md max-w-5xl mx-auto p-10 space-y-5"
        onSubmit={handleSubmit}
      >
        <div className="space-y-3">
          <label htmlFor="category" className="block font-bold">Categoría</label>
          <select
            name="category"
            id="category"
            className="border border-slate-300 w-full p-2 rounded-md"
            value={activity.category}
            onChange={handleChange}
          >
            {categories.map(category => (
              <option value={category.id} key={category.id}>{category.name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-3">
          <label htmlFor="name" className="block font-bold">Actividad</label>
          <input
            type="text"
            name="name"
            id="name"
            className="border border-slate-300 w-full p-2 rounded-md" 
            value={activity.name}
            onChange={handleChange}
            placeholder={`Ej: ${placeholderActivity}`}
          />
        </div>
        <div className="space-y-3">
          <label htmlFor="calories" className="block font-bold">Calorías</label>
          <input
            type="number"
            name="calories"
            id="calories"
            className="border border-slate-300 w-full p-2 rounded-md" 
            value={activity.calories}
            onChange={handleChange}
          />
        </div>
        <button
          type="submit"
          className="bg-slate-900 text-white w-full font-bold py-2 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!isValidActivity()}
        >Guardar cambios</button>
      </form>
  )
}
