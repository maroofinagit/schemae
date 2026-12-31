
"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
    Flame,
    Trophy,
    CalendarDays,
    Target,
    Sparkles,
    Zap,
    Medal,
    Crown,
    ShieldCheck,
    TrendingUp,
    Star,
    ChevronRight,
    CalendarCheck,
    PartyPopper,
    CheckCircle2,
} from "lucide-react";
import { cn } from "@/app/lib/utils";
import { useNotificationStore } from "@/app/store/notificationStore";
import { Progress } from "./ui/progress";
import StreakShare from "./ShareStreak";
import { useUser } from "@/app/context/userContext";


type UserStreak = {
    id: string;
    currentStreak: number;
    longestStreak: number;
    lastActiveDate: Date | string;
    calendarMonth: number;
    calendarYear: number;
    activeDates: number[];
    todayStudyNote: string | null;
};

const STREAK_MILESTONES = [
    { days: 3, title: "Getting Started", icon: Zap, description: "You've taken the first steps towards building a consistent habit.", color: "bg-blue-600/10 text-blue-600" },
    { days: 7, title: "One Week Strong", icon: CalendarDays, description: "You've maintained your learning streak for a week.", color: "bg-green-600/10 text-green-600" },
    { days: 14, title: "Consistency Builder", icon: Target, description: "You've shown consistency in your learning journey.", color: "bg-yellow-600/10 text-yellow-600" },
    { days: 30, title: "Monthly Dedication", icon: CalendarCheck, description: "You've dedicated yourself to learning for a month.", color: "bg-purple-600/10 text-purple-600" },
    { days: 50, title: "Dedicated Learner", icon: Trophy, description: "You've demonstrated dedication to your learning goals.", color: "bg-red-600/10 text-red-600" },
    { days: 90, title: "Quarterly Champion", icon: Trophy, description: "You've achieved a significant milestone in your learning journey.", color: "bg-pink-600/10 text-pink-600" },
    { days: 100, title: "Century Club", icon: Medal, description: "You've reached a major milestone in your learning journey.", color: "bg-indigo-600/10 text-indigo-600" },
    { days: 180, title: "Half-Year Hero", icon: Crown, description: "You've shown exceptional commitment to your learning over the past six months.", color: "bg-teal-600/10 text-teal-600" },
    { days: 365, title: "Year of Excellence", icon: Star, description: "You've maintained an outstanding level of dedication to your learning throughout the year.", color: "bg-orange-600/10 text-orange-600" },
];


const getDateKey = (date: Date | string) => {
    if (typeof date === "string") return date.slice(0, 10);
    return date.toISOString().slice(0, 10);
};

const getLocalDateKey = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const getDayDifference = (first: string, second: string) => {
    const a = new Date(`${first}T00:00:00Z`).getTime();
    const b = new Date(`${second}T00:00:00Z`).getTime();

    return Math.round((b - a) / 86400000);
};

const formatMonth = (month: number, year: number) =>
    new Date(year, month - 1, 1).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });

const getGreeting = (streak: number) => {
    if (streak >= 365) return "A year of extraordinary dedication!";
    if (streak >= 180) return "You're building something remarkable.";
    if (streak >= 90) return "Your discipline is inspiring.";
    if (streak >= 30) return "Consistency looks good on you.";
    if (streak >= 14) return "You're building a wonderful habit.";
    if (streak >= 7) return "One week down. Keep going!";
    if (streak > 0) return "Every day you show up matters.";
    return "Every great journey starts somewhere.";
};

const getStreakStatus = (lastActiveDate: Date | string, today: string) => {
    const lastActive = getDateKey(lastActiveDate);
    const difference = getDayDifference(lastActive, today);

    if (difference === 0) return "active";
    if (difference === 1) return "pending";
    return "inactive";
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: "easeOut" as const },
    },
};

function SectionHeading({
    title,
    description,
    icon: Icon,
}: {
    title: string;
    description: string;
    icon: React.ElementType;
}) {
    return (
        <div className="mb-5 flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
            </div>
            <div className="mb-4">
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                    {title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    {description}
                </p>
            </div>
        </div>
    );
}

function StatCard({
    label,
    value,
    description,
    icon: Icon,
    accent = false,
}: {
    label: string;
    value: string | number;
    description: string;
    icon: React.ElementType;
    accent?: boolean;
}) {
    return (
        <motion.div
            variants={itemVariants}
            className="rounded-2xl border bg-card p-5 transition-colors hover:border-primary/30"
        >
            <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{label}</span>
                <div
                    className={cn(
                        "flex size-9 items-center justify-center rounded-xl",
                        accent
                            ? "bg-orange-500/10 text-orange-500"
                            : "bg-primary/10 text-primary"
                    )}
                >
                    <Icon className="size-4.5" />
                </div>
            </div>

            <p className="mt-4 text-3xl font-bold tracking-tight tabular-nums">
                {value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </motion.div>
    );
}

export default function StreaksClient() {
    const today = new Date();

    const todayKey = getLocalDateKey(today);
    const streakData = useNotificationStore((state) => state.streak);
    const { name } = useUser();

    const { id, currentStreak, longestStreak, lastActiveDate, calendarMonth, calendarYear, activeDates, todayStudyNote } = streakData || {
        id: "",
        currentStreak: 0,
        longestStreak: 0,
        lastActiveDate: todayKey,
        calendarMonth: today.getMonth() + 1,
        calendarYear: today.getFullYear(),
        activeDates: [],
        todayStudyNote: null,
    };

    const monthData = useMemo(() => {
        const firstDay = new Date(calendarYear, calendarMonth - 1, 1);
        const daysInMonth = new Date(
            calendarYear || 0,
            calendarMonth || 0,
            0
        ).getDate();

        const startingDay = firstDay.getDay();

        const activeSet = new Set(activeDates);

        const days = Array.from(
            { length: daysInMonth },
            (_, index) => index + 1
        );

        return {
            days,
            daysInMonth,
            startingDay,
            activeSet,
            activeCount: activeSet.size,
        };
    }, [calendarMonth, calendarYear, activeDates]);

    const status = getStreakStatus(lastActiveDate, todayKey);
    // Calculate milestone status
    const milestones = STREAK_MILESTONES.map((milestone) => ({
        ...milestone,
        achieved: longestStreak >= milestone.days,
        currentlyReached: currentStreak >= milestone.days,
    }));

    // Next milestone based on current streak
    const nextMilestone = STREAK_MILESTONES.find(
        (milestone) => milestone.days > currentStreak
    );

    const monthPercentage = Math.round(
        (monthData.activeCount / monthData.daysInMonth) * 100
    );

    return (
        <motion.main
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto w-full min-h-screen pt-30 max-w-7xl pb-12 flex flex-col space-y-16 px-4 sm:px-6 lg:px-8"
        >
            {/* Header */}
            <motion.div variants={itemVariants}>

                <div className="mt-4">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Streaks & Consistency
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        Every small step counts. Take a look at the
                        consistency you're building, one day at a time.
                    </p>
                </div>
            </motion.div>

            {/* Hero */}
            <motion.section
                variants={itemVariants}
                className="relative mb-12 overflow-hidden rounded-3xl border bg-linear-to-br from-orange-500/13 via-card to-amber-500/6 p-6 sm:p-9"
            >
                <div className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full bg-orange-500/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-amber-500/10 blur-3xl" />

                <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-xs font-medium text-orange-600 dark:text-orange-400">
                            <Sparkles className="size-3.5" />
                            Your consistency journey
                        </div>

                        <div className="mt-6 flex items-center gap-4">
                            <motion.div
                                animate={{
                                    scale: [1, 1.08, 1],
                                    rotate: [0, -4, 4, 0],
                                }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10"
                            >
                                <Flame className="size-9 fill-orange-500 text-orange-500" />
                            </motion.div>

                            <div>
                                <div className="flex items-baseline gap-2">
                                    <motion.span
                                        key={currentStreak}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-6xl font-black tracking-tighter text-orange-500 tabular-nums sm:text-7xl"
                                    >
                                        {currentStreak}
                                    </motion.span>
                                    <span className="text-lg font-medium text-muted-foreground">
                                        {currentStreak === 1 ? "day" : "days"}
                                    </span>

                                </div>
                                <p className="mt-1 text-sm font-medium text-muted-foreground">
                                    Current learning streak
                                </p>
                            </div>
                        </div>

                        <h2 className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
                            {getGreeting(currentStreak)}
                        </h2>

                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                            {status === "active"
                                ? "You've already shown up today. That's another step towards the person you're working to become."
                                : status === "pending"
                                    ? "Your streak is waiting for you. Make today count and keep your momentum alive."
                                    : "Your next chapter starts with today. Come back, learn something, and begin building again."}
                        </p>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-y-6">
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-orange-500/15 bg-background/60 p-6 text-center backdrop-blur-sm md:min-w-48">
                            <div className="flex size-12 items-center justify-center rounded-full bg-orange-500/10">
                                {status === "active" ? (
                                    <ShieldCheck className="size-6 text-green-500" />
                                ) : (
                                    <Flame className="size-6 text-orange-500" />
                                )}
                            </div>

                            <p className="mt-3 text-sm font-semibold">
                                {status === "active"
                                    ? "Active today"
                                    : status === "pending"
                                        ? "Ready to continue?"
                                        : "Fresh start"}
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {status === "active"
                                    ? "You've checked in today."
                                    : status === "pending"
                                        ? "Today is your next opportunity."
                                        : "A new day, a new beginning."}
                            </p>
                        </div>

                        <StreakShare />
                    </div>
                </div>
            </motion.section>

            {/* Statistics */}
            <section >
                <SectionHeading
                    title="Your progress at a glance"
                    description="A few numbers that tell the story of your dedication."
                    icon={TrendingUp}
                />


                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        label="Current streak"
                        value={`${currentStreak} ${currentStreak === 1 ? "day" : "days"}`}
                        description="Your ongoing streak"
                        icon={Flame}
                        accent
                    />
                    <StatCard
                        label="Personal best"
                        value={`${longestStreak} ${longestStreak === 1 ? "day" : "days"}`}
                        description="Your longest streak ever"
                        icon={Trophy}
                    />
                    <StatCard
                        label="Active this month"
                        value={`${monthData.activeCount} days`}
                        description={`${formatMonth(calendarMonth, calendarYear)}`}
                        icon={CalendarCheck}
                    />
                    <StatCard
                        label="Monthly consistency"
                        value={`${monthPercentage}%`}
                        description="Active days out of the month"
                        icon={Target}
                    />
                </div>
            </section>

            <div>
                <SectionHeading
                    title="Milestones"
                    description="Celebrate your progress and the milestones you've reached."
                    icon={PartyPopper}
                />

                <div className="rounded-2xl border px-6 py-8">

                    <div className="flex items-center justify-between gap-x-6 overflow-x-auto">
                        {STREAK_MILESTONES.filter(
                            (milestone) => longestStreak >= milestone.days
                        ).map((milestone) => {
                            const Icon = milestone.icon;

                            return (
                                <div
                                    key={milestone.days}
                                    className="flex min-w-16.25 flex-col items-center text-center"
                                >
                                    <div className="flex gap-3 items-center justify-center ">
                                        <Icon className="size-6" />

                                        <p className={`text-5xl font-bold text-${milestone.color}`}>
                                            {milestone.days}
                                        </p>
                                    </div>

                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        {milestone.title}
                                    </p>
                                </div>
                            );
                        })}

                        {STREAK_MILESTONES.filter(
                            (milestone) => longestStreak < milestone.days
                        ).slice(0, 5).map((milestone) => {
                            const Icon = milestone.icon;

                            return (
                                <div
                                    key={milestone.days}
                                    className="flex min-w-16.25 flex-col items-center text-center"
                                >
                                    <div className="flex gap-3 items-center justify-center ">
                                        <Icon className="size-6" />

                                        <p className={`text-5xl font-bold text-gray-400`}>
                                            {milestone.days}
                                        </p>
                                    </div>

                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        {milestone.title}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                </div>

            </div>

            <motion.section variants={itemVariants}>
                <SectionHeading
                    title="Consistency calendar"
                    description="Every highlighted day represents a day you showed up and made progress."
                    icon={CalendarDays}
                />

                <div className="flex gap-x-12 items-start w-full justify-between">

                    {/* Activity calendar */}
                    <div className="rounded-2xl w-full border bg-card p-5 sm:p-7">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    {formatMonth(calendarMonth, calendarYear)}
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Your monthly activity
                                </p>
                            </div>

                            <div className="rounded-xl bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">
                                {monthData.activeCount} active days
                            </div>
                        </div>

                        <div className="grid grid-cols-7 gap-2 text-center">
                            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                                (day) => (
                                    <div
                                        key={day}
                                        className="pb-2 text-xs font-medium text-muted-foreground"
                                    >
                                        {day}
                                    </div>
                                )
                            )}

                            {Array.from(
                                { length: monthData.startingDay },
                                (_, index) => (
                                    <div key={`empty-${index}`} />
                                )
                            )}

                            {monthData.days.map((day) => {
                                const isActive = monthData.activeSet.has(day);

                                const isCurrentMonth =
                                    calendarMonth === today.getMonth() + 1 &&
                                    calendarYear === today.getFullYear();

                                const isToday =
                                    isCurrentMonth && day === today.getDate();

                                const isFuture =
                                    isCurrentMonth && day > today.getDate();

                                return (
                                    <motion.div
                                        key={day}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            delay: day * 0.012,
                                            duration: 0.2,
                                        }}
                                        className={cn(
                                            "relative flex aspect-square items-center justify-center rounded-xl text-sm font-medium transition-all",
                                            isActive
                                                ? "bg-orange-500 text-white shadow-sm shadow-orange-500/20"
                                                : "bg-gray-200/80 text-muted-foreground",
                                            isToday &&
                                            "ring-2 ring-primary ring-offset-2 ring-offset-card",
                                            isFuture && "opacity-35"
                                        )}
                                    >
                                        {isActive && (
                                            <Flame className="absolute -right-0.5 -top-0.5 size-3 fill-white text-white" />
                                        )}

                                        {day}
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-4 border-t pt-5">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span className="size-3 rounded bg-orange-500" />
                                Active
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span className="size-3 rounded bg-muted" />
                                No activity
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span className="size-3 rounded border-2 border-primary" />
                                Today
                            </div>
                        </div>
                    </div>

                    <div className="w-full">
                        <div className="mb-5">
                            <SectionHeading
                                title="Your milestones"
                                description="Every streak is a step forward."
                                icon={Trophy}
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            {STREAK_MILESTONES.map((milestone) => {
                                const achieved = longestStreak >= milestone.days;

                                const progress = Math.min(
                                    100,
                                    (currentStreak / milestone.days) * 100
                                );

                                const Icon = milestone.icon || Trophy;

                                return (
                                    <motion.div
                                        key={milestone.days}
                                        variants={itemVariants}
                                        className={cn(
                                            "rounded-2xl border p-4 transition-colors",
                                            achieved
                                                ? "border-amber-500/25 bg-amber-500/5"
                                                : "border-border/70 bg-card"
                                        )}
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <div
                                                className={cn(
                                                    "flex size-9 items-center justify-center rounded-xl",
                                                    achieved
                                                        ? "bg-amber-500/10 text-amber-500"
                                                        : "bg-muted text-muted-foreground"
                                                )}
                                            >
                                                <Icon className="size-4.5" />
                                            </div>

                                            {achieved && (
                                                <CheckCircle2 className="size-4 text-amber-500" />
                                            )}
                                        </div>

                                        <div className="mt-3">
                                            <p className="text-sm font-semibold leading-tight">
                                                {milestone.title}
                                            </p>

                                            <p className="mt-1 text-xs text-muted-foreground">
                                                {milestone.days} days
                                            </p>
                                        </div>

                                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{
                                                    width: `${achieved ? 100 : progress}%`,
                                                }}
                                                transition={{
                                                    duration: 0.8,
                                                    ease: "easeOut",
                                                }}
                                                className={cn(
                                                    "h-full rounded-full",
                                                    achieved ? "bg-amber-500" : "bg-primary"
                                                )}
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {nextMilestone && (
                            <div className="mt-4 flex items-center gap-2 rounded-xl bg-muted/50 px-4 py-3">
                                <Flame className="size-4 shrink-0 text-orange-500" />

                                <p className="text-xs text-muted-foreground">
                                    <span className="font-semibold text-foreground">
                                        {nextMilestone.days - currentStreak} more days
                                    </span>{" "}
                                    to unlock {nextMilestone.title}
                                </p>
                            </div>
                        )}
                    </div>

                </div>


            </motion.section>

            {/* Closing encouragement */}
            <motion.section
                variants={itemVariants}
                className="relative overflow-hidden rounded-2xl border bg-card p-6 text-center sm:p-9"
            >
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/6 via-transparent to-orange-500/6" />

                <div className="relative mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Sparkles className="size-6" />
                </div>

                <h2 className="relative mt-4 text-xl font-bold sm:text-2xl">
                    Progress is built one day at a time.
                </h2>

                <p className="relative mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                    You don't have to be perfect. You just have to keep
                    showing up, learning, and moving forward. Let tomorrow
                    be another day you're proud of.
                </p>
            </motion.section>
        </motion.main >
    );
}
