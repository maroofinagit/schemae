
import { create } from "zustand";

interface StreakData {
    id: string;
    currentStreak: number;
    longestStreak: number;
    lastActiveDate: Date | string;
    calendarMonth: number;
    calendarYear: number;
    activeDates: number[];
    todayStudyNote: string | null;
}


type NotificationStore = {
    unreadNotificationsCount: number;
    streak: StreakData | null;
    setStreak: (streak: StreakData | null) => void;
    setUnreadNotificationsCount: (count: number) => void;
    decrementUnreadNotificationsCount: () => void;
    resetUnreadNotificationsCount: () => void;
    markAllNotificationsAsReadStore: () => void;
};

export const useNotificationStore = create<NotificationStore>((set) => ({
    unreadNotificationsCount: 0,

    setUnreadNotificationsCount: (count) =>
        set({ unreadNotificationsCount: count }),

    decrementUnreadNotificationsCount: () =>
        set((state) => ({
            unreadNotificationsCount: Math.max(
                0,
                state.unreadNotificationsCount - 1
            ),
        })),

    resetUnreadNotificationsCount: () =>
        set({ unreadNotificationsCount: 0 }),

    markAllNotificationsAsReadStore: () =>
        set({ unreadNotificationsCount: 0 }),

    streak: null,
    setStreak: (streak) => set({ streak }),
}));
