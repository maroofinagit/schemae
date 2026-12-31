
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

export default function StreakShareCard({
    cardRef,
    recap,
}: StudyRecapStoryProps) {

    const { user } = recap;

    const displayName = user.name?.trim() || "A dedicated learner";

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
            <div className="pointer-events-none absolute -right-32 -top-32 h-137.5 w-137.5 rounded-full bg-[#E9DFCC]/35 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-32 h-125 w-125 rounded-full bg-[#E7E9E4]/60 blur-3xl" />

            {/* MAIN CONTENT */}
            <div className="relative flex h-full flex-col px-18 mt-40"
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
                        <div className="flex relative h-19 w-19 items-center justify-center rounded-full overflow-hidden bg-[#252D35] text-white">
                            <img src="/logo.png" alt="Schemae Logo" className="absolute h-full w-full object-contain" />
                        </div>

                        <div>
                            <p className="text-[39px] font-bold tracking-[0.13em]">
                                SCHEMAE
                            </p>
                            <p className="text-[22px] tracking-[0.2em] text-[#a1671a] uppercase">
                                Your learning journey
                            </p>
                        </div>
                    </div>

                    <p className="text-[29px] font-bold tracking-[0.15em] text-[#A4773E]">
                        STUDY RECAP
                    </p>
                </div>

                {/* INTRODUCTION */}
                <div className="mt-12 flex items-center justify-between gap-10">

                    <div className="w-2/3 flex flex-col gap-2">

                        <h1 className="mt-7 text-[88px] font-bold leading-[1.08] tracking-[-0.055em]">
                            Look how far
                            <br />
                            you've come.
                        </h1>

                        <p className="mt-8 text-[49px] font-semibold italic text-[#A4773E]">
                            {displayName || "Dedicated Learner"}
                        </p>

                        <div className="mt-5 flex items-center gap-4 text-[32px] text-[#77736C]">
                            <span className="leading-snug tracking-wide font-semibold">
                                {recap.preparation.examNames?.length
                                    ? recap.preparation.examNames.join("  |  ")
                                    : "Your learning journey"}
                            </span>
                        </div>
                    </div>



                    <div className="flex flex-col w-1/3 items-start justify-between gap-y-16 h-full tracking-wide">
                        <div>
                            <p className="text-[76px] font-bold leading-none tabular-nums">
                                {recap.preparation.examsEnrolled}
                            </p>
                            <p className="mt-5 text-[40px] leading-snug text-[#77736C]">
                                Exams enrolled
                            </p>
                        </div>

                        <div>
                            <p className="text-[76px] font-bold leading-none tabular-nums">
                                {recap.preparation.subjectsCovered}
                                <span className="text-[42px] font-semibold text-[#A4773E]">
                                    /{recap.preparation.totalSubjects}
                                </span>
                            </p>
                            <p className="mt-5 text-[40px] leading-snug text-[#77736C]">
                                Subjects covered
                            </p>
                        </div>

                        <div>
                            <p className="text-[76px] font-bold leading-none tabular-nums">
                                {recap.preparation.topicsCovered}
                                <span className="text-[42px] font-semibold text-[#A4773E]">
                                    /{recap.preparation.totalTopics}
                                </span>
                            </p>
                            <p className="mt-5 text-[40px] leading-snug text-[#77736C]">
                                Topics covered
                            </p>
                        </div>
                    </div>


                </div>


                {/* ROADMAP PROGRESS */}
                <div className="mt-20 flex flex-col gap-y-0">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-5">
                            <Target className="text-[#A4773E] size-12" />

                            <h2 className="text-[40px] font-bold tracking-[0.09em] uppercase">
                                Roadmap Progress
                            </h2>
                        </div>

                        <p className="text-[57px] font-bold text-[#A4773E] tabular-nums">
                            {Math.round(recap.roadmap.progress)}%
                        </p>
                    </div>

                    <div className="mt-8 h-5.5 w-full overflow-hidden rounded-full bg-[#E5DFD4]">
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

                    <p className="mt-12 text-[44px] text-[#77736C] font-semibold">
                        <span className="font-bold text-[#252D35]">
                            {recap.roadmap.completedTasks}
                        </span>
                        {" "}of {recap.roadmap.totalTasks} learning tasks completed
                    </p>
                </div>

                {/* LEARNING STREAK */}
                <div className="mt-18 rounded-[35px] bg-[#252D35] px-12 py-13 text-[#F7F5F0]">
                    <div className="flex items-center justify-between">

                        <p className="text-[36px] font-bold tracking-[0.2em] text-[#D6B47F] uppercase">
                            Consistency counts
                        </p>


                        <div className="flex h-22.5 w-22.5 items-center justify-center rounded-full bg-[#AD793D]/20">
                            <Flame

                                className="text-[#D6B47F] size-16"
                                strokeWidth={1.7}
                            />
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-3 divide-x divide-white/15">
                        <div className="pr-5">
                            <p className="text-[90px] font-bold leading-none tabular-nums text-[#F1C783]">
                                {recap.streak.current}
                            </p>

                            <p className="mt-5 text-[42px] text-[#D8D2C8]">
                                Current streak
                            </p>
                        </div>

                        <div className="px-7">
                            <p className="text-[90px] font-bold leading-none tabular-nums">
                                {recap.streak.longest}
                            </p>

                            <p className="mt-5 text-[42px] text-[#D8D2C8]">
                                Longest streak
                            </p>
                        </div>

                        <div className="pl-7">
                            <p className="text-[90px] font-bold leading-none tabular-nums">
                                {recap.streak.activeDaysInStoredMonth}
                            </p>

                            <p className="mt-5 text-[42px] text-[#D8D2C8]">
                                Active days
                            </p>
                        </div>
                    </div>
                </div>

                {/* TEST PERFORMANCE */}
                <div className="mt-21.25">
                    <div className="mb-9.5 flex items-center gap-x-8">
                        <ChartNoAxesCombined
                            className="text-[#A4773E] size-16"
                        />

                        <h2 className="text-[40px] font-bold tracking-widest uppercase">
                            Test Performance
                        </h2>
                    </div>

                    <div className="flex items-center justify-between gap-x-10">
                        <div>
                            <p className="text-[76px] font-semibold leading-none tabular-nums">
                                {Math.round(recap.tests.averageScore)}%
                            </p>

                            <p className="mt-5 text-[40px] text-[#77736C]">
                                Average score
                            </p>
                        </div>

                        <div>
                            <p className="text-[76px] font-semibold leading-none tabular-nums text-[#A4773E]">
                                {Math.round(recap.tests.highestScore)}%
                            </p>

                            <p className="mt-5 text-[40px] text-[#77736C]">
                                Best score
                            </p>
                        </div>

                        <div>
                            <p className="text-[76px] font-semibold leading-none tabular-nums">
                                {recap.tests.attempted}
                            </p>

                            <p className="mt-5 text-[40px] text-[#77736C]">
                                Tests attempted
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-12">
                    <p className=" text-[40px] font-semibold text-[#77736C]">
                        Visit <span className="text-[#A4773E] font-bold">www.schemae.vercel.app</span> to explore more.
                    </p>
                </div>

            </div>
            <Target className="text-[#A4773E] size-12 absolute bottom-10 right-10" />
        </div>
    );
}

