import { useContext } from "react";
import { ActivityContext } from "../contexts/ActivityContext";

export const useActivity = () => {
    const context = useContext(ActivityContext);

    if (!context)
        throw Error('Should be used within ActivityProvider element');

    return context;
}
