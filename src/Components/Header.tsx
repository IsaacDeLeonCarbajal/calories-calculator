import { IconRestore } from "@tabler/icons-react";

import { useActivity } from "../hooks/useActivity";

type HeaderProps = {
    emptyList: boolean;
};

export default function Header({ emptyList }: HeaderProps) {
    const { activityDispatch } = useActivity();

    return (
        <header className="items-center bg-lime-700 py-10 px-3">
            <div className="flex justify-between max-w-6xl mx-auto">
                <h1 className="text-2xl font-bold uppercase text-white">Calories Calculator</h1>

                <button onClick={() => activityDispatch({ type: 'reset' })} className="bg-amber-400 rounded-md shadow hover:cursor-pointer disabled:opacity-10 disabled:cursor-default p-1" title="Reset App" disabled={emptyList}>
                    <IconRestore />
                </button>
            </div>
        </header>
    );
}
