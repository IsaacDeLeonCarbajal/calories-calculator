import { createContext, type Dispatch } from "react"
import type { ActivityAction, ActivityState } from "../reducers/activityReducer";

type ActivityContextProps = {
    activityState: ActivityState;
    activityDispatch: Dispatch<ActivityAction>;
}

export const ActivityContext = createContext<ActivityContextProps>(null!);
