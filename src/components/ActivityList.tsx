import { categories } from "@/data/db";
import type { ActivityActions } from "@/reducers/activity.reducer";
import type { Activity } from "@/types";
import { formatName } from "@/utils";
import { TrashIcon } from "@heroicons/react/24/outline";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import type { ActionDispatch } from "react";

type ActivityListProps = {
  activities: Activity[];
  dispatch: ActionDispatch<[actions: ActivityActions]>
};

export function ActivityList({ activities, dispatch }: ActivityListProps) {
  const categoryName = (category: Activity["category"]) =>
    categories.map((cat) => (cat.id === category ? cat.name : ""));
  return (
    <>
      {activities.map((activity) => {
        const badgeClass = activity.category === 1 ? "bg-green-500" : "bg-orange-500"
        const removeActivityAction = () => dispatch({ type: "REMOVE_ACTIVITY", payload: activity.id })
        const saveEditingActivityIdAction = () => dispatch({ type: "SAVE_EDITNG_ACTIVITY_ID", payload: activity.id })
        return (
          <div
            key={activity.id}
            className="max-w-5xl mx-auto py-10 px-5 bg-white shadow-md relative"
          >
            <span
              className={`${badgeClass} text-white text-lg font-semibold absolute top-1 -left-3 py-1 px-3 rounded`}
            >
              {categoryName(+activity.category)}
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
