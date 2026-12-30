"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { format, isSameDay, subDays } from "date-fns";
import { useNotificationStore } from "@/app/store/notificationStore";


export default function StreakToast({ userId }: { userId: string }) {
    const streak = useNotificationStore((state) => state.streak);

    useEffect(() => {
        console.log("[StreakToast] Effect executed");
        console.log("[StreakToast] Streak:", streak);
        console.log("[StreakToast] User ID:", userId);

        if (!streak) {
            console.log("[StreakToast] Exiting: streak is null");
            return;
        }

        const today = format(new Date(), "yyyy-MM-dd");
        const storageKey = `streak-toast-${userId}-${today}`;

        console.log("[StreakToast] Storage key:", storageKey);
        console.log(
            "[StreakToast] Existing key:",
            sessionStorage.getItem(storageKey)
        );

        if (sessionStorage.getItem(storageKey)) {
            console.log("[StreakToast] Exiting: already shown");
            return;
        }

        const lastActiveDate = new Date(streak.lastActiveDate);
        const yesterday = subDays(new Date(), 1);

        console.log("[StreakToast] Last active:", lastActiveDate);
        console.log("[StreakToast] Today:", new Date());
        console.log(
            "[StreakToast] Is today:",
            isSameDay(lastActiveDate, new Date())
        );
        console.log(
            "[StreakToast] Is yesterday:",
            isSameDay(lastActiveDate, yesterday)
        );

        if (isSameDay(lastActiveDate, new Date())) {
            toast.success(`You're on a ${streak.currentStreak}-day streak! Keep it up!`, {
                description: "Great job! Keep completing tasks to maintain your streak.",
                duration: 5000,
                closeButton: true,
            });
            sessionStorage.setItem(storageKey, "true");
            return;
        }

        if (isSameDay(lastActiveDate, yesterday)) {
            console.log("[StreakToast] Showing warning toast");

            toast.warning(`${streak.currentStreak}-day streak at risk!`, {
                description:
                    "Complete a task, take a test, or add a study note today to keep your streak alive.",
                duration: 5000,
                closeButton: true,
            });
        } else {
            console.log("[StreakToast] Showing ended toast");

            toast.error("Your streak has ended!", {
                description:
                    "You missed a day. Don't worry, start again today and build a new streak!",
                duration: 5000,
                closeButton: true,
            });
        }

        sessionStorage.setItem(storageKey, "true");
        console.log("[StreakToast] Storage key saved");
    }, [streak, userId]);

    return null;
}