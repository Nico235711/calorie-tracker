import type { Activity } from "@/types"

type CalorieTrackerProps = {
  activities: Activity[]
}

function CalorieDisplay ({ text, value }: { text: string, value: number }) {
  return (
    <div className="flex flex-col text-center">
      <span className="text-lg">{value}</span>
      <span className="text-lg">{text}</span>
    </div>
  )
}

export function CalorieTracker({ activities }: CalorieTrackerProps) {
  const consumedCalories = activities.reduce((accu, activity) => activity.category === 1 ? accu + activity.calories : accu, 0)
  const burnedCalories = activities.reduce((accu, activity) => activity.category === 2 ? accu + activity.calories : accu, 0)
  const diff = consumedCalories - burnedCalories
  return (
    <div className="max-w-5xl mx-auto text-white space-y-5 md:space-y-0 flex flex-col md:flex-row md:justify-between items-center">
      <CalorieDisplay text="Calorías Consumidas" value={consumedCalories} />
      <CalorieDisplay text="Calorías Quemadas" value={burnedCalories} />
      <CalorieDisplay text="Diferencia" value={diff} />
    </div>
  )
}
