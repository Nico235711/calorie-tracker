import { ActivityContext } from "@/context/activity.context";
import { useContext } from "react";

export function useActivity() {
  const context = useContext(ActivityContext)
  if (!context) throw new Error("App must be used within a Activity context");
  return context
}
