"use client";

import {
    createContext,
    useContext,
    useState,
    ReactNode,
    useEffect,
} from "react";
import { useNotificationStore } from "../store/notificationStore";

type UserContextType = {
    id: string;
    name: string | null;
    email: string | null;
    soundEnabled: boolean;
    setSoundEnabled: (enabled: boolean) => void;
};

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({
    children,
    user,
}: {
    children: ReactNode;
    user: {
        email: string | null;
        id: string;
        name: string | null;
        soundEnabled: boolean;
        streaks: {
            activeDates: number[];
            calendarMonth: number;
            calendarYear: number;
            currentStreak: number;
            id: string;
            lastActiveDate: Date;
            longestStreak: number;
            todayStudyNote: string | null;
        } | null;

    };
}) {
    const [soundEnabled, setSoundEnabled] = useState(
        user.soundEnabled
    );

    const { setStreak } = useNotificationStore();

    useEffect(() => {
        setStreak(user.streaks);
    }, [user.streaks, setStreak]);

    return (
        <UserContext.Provider
            value={{
                id: user.id,
                name: user.name,
                email: user.email,
                soundEnabled,
                setSoundEnabled,
            }}
        >
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error(
            "useUser must be used inside UserProvider"
        );
    }

    return context;
}