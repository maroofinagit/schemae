
import { create } from "zustand";

type NotificationStore = {
    unreadNotificationsCount: number;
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
}));
