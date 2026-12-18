import { categories } from "@/data/db";
import { useActivity } from "@/hooks/useActivity";
import type { Activity } from "@/types";
import { formatName } from "@/utils";
import { TrashIcon } from "@heroicons/react/24/outline";
import { PencilSquareIcon } from "@heroicons/react/24/outline";

export function ActivityList() {
  const { state: { activities }, dispatch } = useActivity()
  const categoryName = (categoryId: Activity["category"]) =>
    categories.find((cat) => cat.id === categoryId)?.name;
  return (
    <>
      {activities.map((activity) => {
        const badgeClass = activity.category === 1 ? "bg-green-500" : "bg-orange-500"
        const removeActivityAction = () => dispatch({ type: "REMOVE_ACTIVITY", payload: activity.id })
        const saveEditingActivityIdAction = () => dispatch({ type: "SAVE_EDITNG_ACTIVITY_ID", payload: activity.id })
        return (
          <div
            key={activity.id}
            className="max-w-5xl mx-auto p-5 bg-white shadow-md"
          >
            <span
              className={`${badgeClass} text-white text-lg font-semibold py-1 px-3 rounded`}
            >
              {categoryName(activity.category)}
            </span>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-lg font-bold">{formatName(activity.name)}</p>
                <span className="text-lg">{activity.calories} Kg</span>
              </div>
              <div>
                <button type="button" onClick={saveEditingActivityIdAction}>
                  <PencilSquareIcon className="text-green-500 size-8" />
                </button>
                <button type="button" onClick={removeActivityAction}>
                  <TrashIcon className="text-red-500 size-8" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
