
"use client";

import {
    ArrowUpRight,
    BookOpen,
    Brain,
    CheckCircle2,
    Clock3,
    Flame,
    GraduationCap,
    Medal,
    Sparkles,
    Target,
    Trophy,
    TrendingUp,
    Zap,
    Award,
    BookMarked,
    CalendarDays,
    ChartNoAxesCombined,
    MessageCircleQuestion,
    TrendingDown,
} from "lucide-react";

// Matches the response returned by getUserStudyRecap()

export interface StudyRecap {
    user: {
        id: string;
        name: string | null;
        memberSince: Date | string;
    };

    preparation: {
        examsEnrolled: number;
        examNames: string[];
        totalSubjects: number;
        totalTopics: number;
        topicsCovered: number;
        subjectsCovered: number;
    };

    roadmap: {
        progress: number;
        totalTasks: number;
        completedTasks: number;
        pendingTasks: number;
        totalPhases: number;
        completedPhases: number;
        totalWeeks: number;
        completedWeeks: number;
        totalMilestones: number;
        achievedMilestones: number;
    };

    tests: {
        totalGenerated: number;
        attempted: number;
        passed: number;
        failed: number;
        passRate: number;
        breakdown: {
            weekly: number;
            phase: number;
            final: number;
        };
        averageScore: number;
        highestScore: number;
        lowestScore: number;
        totalMarksScored: number;
        totalMarksAvailable: number;
        questionsAnswered: number;
        questionsAttempted: number;
        timeSpentSeconds: number;
        timeSpentMinutes: number;
        performanceImprovement: number | null;
        firstScore: number | null;
        latestScore: number | null;
    };

    streak: {
        current: number;
        longest: number;
        lastActiveDate: Date | string | null;
        activeDaysInStoredMonth: number;
        activeDates: number[];
        calendarMonth: number | null;
        calendarYear: number | null;
    };
}

interface StudyRecapStoryProps {
    recap: StudyRecap;
    cardRef: React.RefObject<HTMLDivElement | null>;
}

const Stat = ({
    icon: Icon,
    label,
    value,
    suffix,
    accent = false,
}: {
    icon: typeof Flame;
    label: string;
    value: string | number;
    suffix?: string;
    accent?: boolean;
}) => (
    <div className="rounded-2xl border border-white/9 bg-white/4.5 p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
            <span className="text-[#A9B3C2] text-lg tracking-wide">
                {label}
            </span>
            <Icon
                size={26}
                strokeWidth={1.7}
                className={accent ? "text-[#E9AE55]" : "text-[#8F9BAB]"}
            />
        </div>

        <div className="mt-5 flex items-baseline gap-2">
            <span
                className={`text-5xl font-bold tracking-tight ${accent ? "text-[#F1BB68]" : "text-[#F5F2EC]"
                    }`}
            >
                {value}
            </span>

            {suffix && (
                <span className="text-lg text-[#A9B3C2]">
                    {suffix}
                </span>
            )}
        </div>
    </div>
);

export default function StreakShareCard({
    cardRef,
    recap,
}: StudyRecapStoryProps) {

    const { user, preparation, roadmap, tests, streak } = recap;

    const displayName = user.name?.trim() || "A dedicated learner";

    const examName =
        preparation.examNames.length > 0
            ? preparation.examNames.join(" · ")
            : "Your learning journey";

    const score = Math.round(tests.averageScore);

    const improvement = tests.performanceImprovement;

    const hours = Math.floor(tests.timeSpentMinutes / 60);
    const minutes = tests.timeSpentMinutes % 60;

    const studyTime =
        hours > 0
            ? `${hours}h ${minutes}m`
            : `${minutes}m`;

    const hasActivity = streak.activeDaysInStoredMonth > 0;

    return (
        <div
            ref={cardRef}
            id="schemae-study-recap"
            className="relative shrink-0 overflow-hidden bg-[#F7F5F0] font-sans text-[#252D35]"
            style={{
                width: "1080px",
                height: "1920px",
            }}
        >
            {/* BACKGROUND DETAILS */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-[550px] w-[550px] rounded-full bg-[#E9DFCC]/35 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-[#E7E9E4]/60 blur-3xl" />

            {/* MAIN CONTENT */}
            <div className="relative flex h-full flex-col px-[88px] py-[105px] "
                style={{
                    transform: "scale(0.82)",
                    transformOrigin: "top left",
                    width: "1319px",
                    height: "1847px",
                }}
            >

                {/* HEADER */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-5">
                        <div className="flex h-[76px] w-[76px] items-center justify-center rounded-[22px] bg-[#252D35] text-white">
                            <GraduationCap size={42} strokeWidth={1.7} />
                        </div>

                        <div>
                            <p className="text-[39px] font-bold tracking-[0.13em]">
                                SCHEMAE
                            </p>
                            <p className="text-[19px] tracking-[0.2em] text-[#A4773E] uppercase">
                                Your learning journey
                            </p>
                        </div>
                    </div>

                    <p className="text-[19px] font-semibold tracking-[0.15em] text-[#A4773E]">
                        STUDY RECAP
                    </p>
                </div>

                {/* INTRODUCTION */}
                <div className="mt-[105px]">
                    <p className="text-[24px] font-semibold tracking-[0.2em] text-[#A4773E] uppercase">
                        Every step matters.
                    </p>

                    <h1 className="mt-7 text-[88px] font-semibold leading-[1.08] tracking-[-0.055em]">
                        Look how far
                        <br />
                        you've come.
                    </h1>

                    <p className="mt-8 text-[49px] font-medium italic text-[#A4773E]">
                        {recap.user.name || "Dedicated Learner"}
                    </p>

                    <div className="mt-5 flex items-center gap-4 text-[27px] text-[#77736C]">
                        <BookOpen size={29} />
                        <span className="leading-snug">
                            {recap.preparation.examNames?.length
                                ? recap.preparation.examNames.join("  ·  ")
                                : "Your learning journey"}
                        </span>
                    </div>
                </div>

                {/* PREPARATION */}
                <div className="mt-[90px] border-y border-[#D9D0C2] py-[48px]">
                    <div className="mb-[42px] flex items-center justify-between">
                        <h2 className="text-[37px] font-bold tracking-[0.12em] uppercase">
                            Your Preparation
                        </h2>

                        <BookMarked size={34} className="text-[#A4773E]" />
                    </div>

                    <div className="grid grid-cols-3 gap-5">
                        <div>
                            <p className="text-[76px] font-semibold leading-none tabular-nums">
                                {recap.preparation.examsEnrolled}
                            </p>
                            <p className="mt-5 text-[25px] leading-snug text-[#77736C]">
                                Exams enrolled
                            </p>
                        </div>

                        <div>
                            <p className="text-[76px] font-semibold leading-none tabular-nums">
                                {recap.preparation.subjectsCovered}
                                <span className="text-[37px] font-normal text-[#A4773E]">
                                    /{recap.preparation.totalSubjects}
                                </span>
                            </p>
                            <p className="mt-5 text-[25px] leading-snug text-[#77736C]">
                                Subjects covered
                            </p>
                        </div>

                        <div>
                            <p className="text-[76px] font-semibold leading-none tabular-nums">
                                {recap.preparation.topicsCovered}
                                <span className="text-[37px] font-normal text-[#A4773E]">
                                    /{recap.preparation.totalTopics}
                                </span>
                            </p>
                            <p className="mt-5 text-[25px] leading-snug text-[#77736C]">
                                Topics covered
                            </p>
                        </div>
                    </div>
                </div>

                {/* ROADMAP PROGRESS */}
                <div className="mt-[85px]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-5">
                            <Target size={39} className="text-[#A4773E]" />

                            <h2 className="text-[37px] font-bold tracking-[0.09em] uppercase">
                                Roadmap Progress
                            </h2>
                        </div>

                        <p className="text-[57px] font-bold text-[#A4773E] tabular-nums">
                            {Math.round(recap.roadmap.progress)}%
                        </p>
                    </div>

                    <div className="mt-8 h-[22px] w-full overflow-hidden rounded-full bg-[#E5DFD4]">
                        <div
                            className="h-full rounded-full bg-[#A4773E]"
                            style={{
                                width: `${Math.min(
                                    100,
                                    Math.max(0, recap.roadmap.progress)
                                )}%`,
                            }}
                        />
                    </div>

                    <p className="mt-6 text-[26px] text-[#77736C]">
                        <span className="font-semibold text-[#252D35]">
                            {recap.roadmap.completedTasks}
                        </span>
                        {" "}of {recap.roadmap.totalTasks} learning tasks completed
                    </p>
                </div>

                {/* LEARNING STREAK */}
                <div className="mt-[85px] rounded-[35px] bg-[#252D35] px-[48px] py-[52px] text-[#F7F5F0]">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[21px] font-semibold tracking-[0.2em] text-[#D6B47F] uppercase">
                                Consistency counts
                            </p>

                            <h2 className="mt-4 text-[43px] font-semibold">
                                Your Learning Streak
                            </h2>
                        </div>

                        <div className="flex h-[90px] w-[90px] items-center justify-center rounded-full bg-[#AD793D]/20">
                            <Flame
                                size={55}
                                className="text-[#D6B47F]"
                                strokeWidth={1.7}
                            />
                        </div>
                    </div>

                    <div className="mt-[55px] grid grid-cols-3 divide-x divide-white/15">
                        <div className="pr-5">
                            <p className="text-[83px] font-bold leading-none tabular-nums text-[#F1C783]">
                                {recap.streak.current}
                            </p>

                            <p className="mt-5 text-[23px] text-[#D8D2C8]">
                                Current streak
                            </p>
                        </div>

                        <div className="px-7">
                            <p className="text-[83px] font-bold leading-none tabular-nums">
                                {recap.streak.longest}
                            </p>

                            <p className="mt-5 text-[23px] text-[#D8D2C8]">
                                Longest streak
                            </p>
                        </div>

                        <div className="pl-7">
                            <p className="text-[83px] font-bold leading-none tabular-nums">
                                {recap.streak.activeDaysInStoredMonth}
                            </p>

                            <p className="mt-5 text-[23px] text-[#D8D2C8]">
                                Active days
                            </p>
                        </div>
                    </div>
                </div>

                {/* TEST PERFORMANCE */}
                {recap.tests.attempted > 0 && (
                    <div className="mt-[85px]">
                        <div className="mb-[38px] flex items-center gap-5">
                            <ChartNoAxesCombined
                                size={38}
                                className="text-[#A4773E]"
                            />

                            <h2 className="text-[37px] font-bold tracking-[0.1em] uppercase">
                                Test Performance
                            </h2>
                        </div>

                        <div className="grid grid-cols-3 gap-5">
                            <div>
                                <p className="text-[76px] font-semibold leading-none tabular-nums">
                                    {Math.round(recap.tests.averageScore)}%
                                </p>

                                <p className="mt-5 text-[25px] text-[#77736C]">
                                    Average score
                                </p>
                            </div>

                            <div>
                                <p className="text-[76px] font-semibold leading-none tabular-nums text-[#A4773E]">
                                    {Math.round(recap.tests.highestScore)}%
                                </p>

                                <p className="mt-5 text-[25px] text-[#77736C]">
                                    Best score
                                </p>
                            </div>

                            <div>
                                <p className="text-[76px] font-semibold leading-none tabular-nums">
                                    {recap.tests.attempted}
                                </p>

                                <p className="mt-5 text-[25px] text-[#77736C]">
                                    Tests attempted
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* CLOSING */}
                <div className="mt-auto border-t border-[#D9D0C2] pt-[48px] text-center">
                    <p className="text-[49px] font-semibold tracking-tight">
                        Small steps. Big ambitions.
                    </p>

                    <p className="mt-5 text-[27px] leading-relaxed text-[#77736C]">
                        Keep learning. Keep growing.
                        <br />
                        Keep showing up.
                    </p>

                    <div className="my-[35px] flex items-center justify-center gap-6">
                        <span className="h-px w-[85px] bg-[#AD793D]/50" />

                        <Sparkles size={30} className="text-[#A4773E]" />

                        <span className="h-px w-[85px] bg-[#AD793D]/50" />
                    </div>

                    <p className="text-[23px] font-bold tracking-[0.3em] text-[#A4773E]">
                        MADE WITH SCHEMAE
                    </p>
                </div>
            </div>
        </div>
    );
}

