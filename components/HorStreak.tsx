
"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/app/lib/utils";
import {
    addDays,
    format,
    isAfter,
    isSameDay,
    startOfDay,
    startOfWeek,
    subDays,
} from "date-fns";
import {
    Flame,
    Trophy,
    CalendarCheck,
    Sparkles,
    BookOpen,
    Send,
    CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { toast } from "sonner";
import { updateStreak } from "@/app/actions/action";
import { useUser } from "@/app/context/userContext";
import { useNotificationStore } from "@/app/store/notificationStore";

interface StreakOverviewProps {
    today?: Date;
    className?: string;
}

export function HorStreak({
    today = new Date(),
    className,
}: StreakOverviewProps) {

    const { streak, setStreak, setStudyRecap } = useNotificationStore();
    const [studyNote, setStudyNote] = useState(streak?.todayStudyNote || "");
    const { id } = useUser();

    const todayStart = startOfDay(today);

    // A streak remains current only if the user was active today or yesterday.
    const lastActive = streak?.lastActiveDate
        ? startOfDay(new Date(streak.lastActiveDate))
        : null;

    const isStreakCurrent =
        lastActive !== null &&
        (isSameDay(lastActive, todayStart) ||
            isSameDay(lastActive, subDays(todayStart, 1)));

    const currentStreak = isStreakCurrent
        ? streak?.currentStreak ?? 0
        : 0;

    // Check whether today is already active.
    const isTodayLastActive =
        lastActive !== null &&
        isSameDay(lastActive, todayStart);

    const isNoteSubmitted = streak?.todayStudyNote ? true : false;

    const [isSubmitted, setIsSubmitted] = useState(
        false
    );

    const longestStreak = streak?.longestStreak ?? 0;
    const activeDates = streak?.activeDates ?? [];

    const MILESTONES = [
        { days: 7, label: "1 Week" },
        { days: 14, label: "2 Weeks" },
        { days: 30, label: "1 Month" },
        { days: 60, label: "2 Months" },
        { days: 90, label: "3 Months" },
        { days: 180, label: "6 Months" },
        { days: 365, label: "1 Year" },
    ];

    // Highest milestone ever achieved
    const achievedMilestone = [...MILESTONES]
        .reverse()
        .find((milestone) => longestStreak >= milestone.days);

    // Next milestone in the current streak
    const incomingMilestone = MILESTONES.find(
        (milestone) => milestone.days > currentStreak
    );

    // Build the current week, starting Monday.
    const weekStart = startOfWeek(todayStart, {
        weekStartsOn: 1,
    });

    const weekDays = Array.from({ length: 7 }, (_, index) =>
        addDays(weekStart, index)
    );

    const getDayStatus = (date: Date) => {
        if (!streak) return "unknown";

        const isTrackedMonth =
            date.getMonth() + 1 === streak.calendarMonth &&
            date.getFullYear() === streak.calendarYear;

        // Don't show future dates as inactive.
        if (!isTrackedMonth || isAfter(date, todayStart)) {
            return "unknown";
        }

        return activeDates.includes(date.getDate())
            ? "active"
            : "inactive";
    };

    // Daily study check-in submission.
    const handleCheckIn = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const trimmedNote = studyNote.trim();
        if (!trimmedNote) return;

        const response = await updateStreak(id, trimmedNote); // Assuming userId is available in the scope
        if (!response.success) {
            toast.error("Failed to update streak. Please try again.");
            return;
        }

        setStreak(response.streak ?? null); // Update the streak in the store
        if (response.streak) {
            setStudyRecap((prev) => ({
                ...prev!,
                streak: {
                    ...prev!.streak,
                    current: response.streak.currentStreak,
                    longest: response.streak.longestStreak,
                    lastActiveDate: response.streak.lastActiveDate,
                    activeDaysInStoredMonth: response.streak.activeDates.length,
                    activeDates: response.streak.activeDates,
                    calendarMonth: response.streak.calendarMonth,
                    calendarYear: response.streak.calendarYear,
                },
            }));
        }
        toast.success("Streak maintained! Your learning effort for today counts.");
        setIsSubmitted(true);
    };

    if (streak === null) {
        return (
            null
        );
    }

    console.log("Today's Study Note:", streak.todayStudyNote);
    console.log("Note Submitted:", isNoteSubmitted);
    console.log("Is Today Last Active:", isTodayLastActive);

    return (
        <section
            className={cn(
                "relative w-full overflow-hidden rounded-2xl border bg-card",
                className
            )}
        >
            {/* Subtle background decoration */}
            <div className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full bg-orange-500/6 blur-3xl" />

            <div className="relative p-5 sm:p-7">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">

                    {/* Main streak information */}
                    <div className="flex min-w-0 items-center gap-5 lg:w-60 lg:shrink-0">
                        <div className="relative flex size-19 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10">
                            <Flame className="size-10 text-orange-500" />

                            {currentStreak > 0 && (
                                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border-2 border-card bg-orange-500">
                                    <Sparkles className="size-3 text-white" />
                                </span>
                            )}
                        </div>

                        <div className="min-w-0">
                            <p className="text-sm font-medium text-muted-foreground">
                                Current streak
                            </p>

                            <div className="mt-0.5 flex items-baseline gap-2">
                                <span className="text-5xl font-bold tracking-tighter tabular-nums">
                                    {currentStreak}
                                </span>

                                <span className="text-base font-medium text-muted-foreground">
                                    {currentStreak === 1 ? "day" : "days"}
                                </span>
                            </div>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {currentStreak > 0
                                    ? "You're building a habit."
                                    : "Start a new streak today."}
                            </p>
                        </div>
                    </div>

                    {/* Weekly activity */}
                    <div className="min-w-0 flex-1 lg:border-l lg:pl-9">
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <div>
                                <h3 className="text-sm font-semibold">
                                    Weekly activity
                                </h3>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                    Your consistency, day by day
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <Badge variant={isTodayLastActive ? "defaultMine" : "destructive"}>
                                    {isTodayLastActive
                                        ? "Streak Maintained!"
                                        : "Complete your streak today!"}
                                </Badge>

                                <span className="shrink-0 rounded-lg bg-green-700 px-2.5 py-1.5 text-xs font-semibold text-green-100">
                                    {format(weekStart, "MMM d")} – {format(weekDays[6], "MMM d")}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-7 gap-2 sm:gap-3">
                            {weekDays.map((date) => {
                                const status = getDayStatus(date);
                                const isToday = isSameDay(date, todayStart);

                                return (
                                    <div
                                        key={date.toISOString()}
                                        className="flex min-w-0 flex-col items-center gap-2"
                                    >
                                        <span
                                            className={cn(
                                                "text-xs font-medium",
                                                isToday
                                                    ? "text-blue-600 dark:text-blue-400"
                                                    : "text-muted-foreground"
                                            )}
                                        >
                                            {format(date, "EEE")}
                                        </span>

                                        <div
                                            className={cn(
                                                "flex aspect-square w-full max-w-11 items-center justify-center rounded-xl border text-sm font-semibold tabular-nums transition-colors",

                                                status === "active" &&
                                                "border-green-600 bg-green-600 text-white shadow-sm shadow-blue-600/20",

                                                status !== "active" &&
                                                "border-border/70 bg-transparent text-muted-foreground",

                                                isToday &&
                                                status !== "active" &&
                                                "border-blue-600 text-foreground"
                                            )}
                                            aria-label={`${format(date, "EEEE, MMMM d")}: ${status === "active"
                                                ? "Active"
                                                : status === "inactive"
                                                    ? "No activity"
                                                    : "Not tracked"
                                                }`}
                                        >
                                            {format(date, "d")}
                                        </div>

                                        <div
                                            className={cn(
                                                "size-1.5 rounded-full",
                                                status === "active"
                                                    ? "bg-emerald-500"
                                                    : (status === "inactive" && isToday)
                                                        ? "bg-blue-500"
                                                        : "bg-transparent"
                                            )}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Daily Study Check-in */}
                {!isTodayLastActive ? (
                    <div className="mt-7 border-t pt-5">
                        <div className="rounded-xl border bg-muted/20 p-4 sm:p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                                    <BookOpen className="size-5" />
                                </div>

                                <h3 className="font-medium text-muted-foreground">
                                    Didn't complete a task or test today?
                                    That's okay! Tell us what you revised
                                    or studied to maintain your streak.
                                </h3>
                            </div>

                            <form
                                onSubmit={handleCheckIn}
                                className="mt-4 flex items-center gap-2"
                            >
                                <input
                                    type="text"
                                    value={studyNote}
                                    onChange={(e) =>
                                        setStudyNote(e.target.value.slice(0, 120))
                                    }
                                    disabled={isSubmitted}
                                    maxLength={120}
                                    placeholder="e.g. Revised binary search and practiced Java DSA..."
                                    className={cn(
                                        "h-10 min-w-0 flex-1 rounded-xl border border-gray-400 bg-background px-3 text-sm outline-none transition-all",
                                        "placeholder:text-muted-foreground/60",
                                    )}
                                />

                                <button
                                    type="submit"
                                    disabled={!studyNote.trim() || isSubmitted}
                                    className="flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Send className="size-3.5" />
                                    <span className="hidden sm:inline">Submit</span>
                                </button>
                            </form>

                            <div className="mt-2 flex justify-end">
                                <span className="text-[10px] tabular-nums text-muted-foreground">
                                    {studyNote.length}/120
                                </span>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="mt-7 border-t pt-5">
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/4 p-4 sm:p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                                    <CheckCircle2 className="size-5" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                                            Streak maintained!
                                        </h3>
                                        <Sparkles className="size-3.5 text-emerald-500" />
                                    </div>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Your learning effort for today counts. Keep showing up!
                                    </p>
                                </div>

                                <Flame className="size-5 shrink-0 fill-orange-500 text-orange-500" />
                            </div>

                            {isNoteSubmitted && (
                                <div className="mt-3 rounded-lg border border-emerald-500/10 bg-background/60 px-3 py-2.5">
                                    <p className="text-[10px] text-muted-foreground">
                                        Today's learning note
                                    </p>
                                    <p className="mt-1 wrap-break-word text-sm font-medium">
                                        {studyNote}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Statistics */}
                <div className="mt-6 flex items-center justify-between border-t pt-5">
                    <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3.5 sm:p-4">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
                            <Trophy className="size-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">
                                Personal best
                            </p>
                            <p className="mt-0.5 text-xl font-bold tracking-tight tabular-nums">
                                {longestStreak}
                                <span className="ml-1 text-xs font-medium text-muted-foreground">
                                    days
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3.5 sm:p-4">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                            <CalendarCheck className="size-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">
                                Monthly activity
                            </p>
                            <p className="mt-0.5 text-xl font-bold tracking-tight tabular-nums">
                                {activeDates.length}
                                <span className="ml-1 text-xs font-medium text-muted-foreground">
                                    days
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3.5 sm:p-4">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
                            <Sparkles className="size-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">
                                Milestones Achieved
                            </p>
                            <p className="mt-0.5 text-xl font-bold tracking-tight tabular-nums">
                                {achievedMilestone ? achievedMilestone.label : "None"}
                            </p>

                        </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3.5 sm:p-4">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
                            <Sparkles className="size-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">
                                Milestones Incoming
                            </p>
                            <p className="mt-0.5 text-xl font-bold tracking-tight tabular-nums">
                                {incomingMilestone ? incomingMilestone.label : "None"}
                            </p>

                        </div>
                    </div>

                    <Link
                        href="/dashboard/streaks"
                        className="col-span-1 flex items-center justify-center gap-2 rounded-lg border border-blue-800 bg-transparent font-semibold text-blue-800 transition-colors hover:bg-blue-800 hover:text-white sm:p-2 w-fit h-fit"
                    >
                        <Sparkles className="size-4" />
                        <span className="text-xs sm:text-sm">
                            Detailed Streaks
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
