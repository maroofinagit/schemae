"use client";
import type { RefObject } from "react";

interface StreakShareCardProps {
    cardRef: RefObject<HTMLDivElement | null>;
    currentStreak: number;
    milestoneDays: number;
    displayName?: string;
}

export default function StreakShareCard({
    cardRef,
    currentStreak,
    milestoneDays,
    displayName,
}: StreakShareCardProps) {
    return (
        <div
            ref={cardRef}
            className="relative flex h-480 w-270 flex-col items-center justify-between overflow-hidden bg-[#101827] px-20 py-28 text-white"
        >
            {/* Branding */}
            <div className="text-4xl font-semibold tracking-[0.3em] text-white/70">
                SCHEMAE
            </div>

            {/* Main achievement */}
            <div className="flex flex-col items-center text-center">
                <div className="mb-12 flex size-44 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-8xl">
                    🔥
                </div>

                <p className="text-4xl font-medium uppercase tracking-[0.3em] text-amber-300">
                    Milestone unlocked
                </p>

                <h1 className="mt-10 text-[180px] font-bold leading-none tracking-tight">
                    {milestoneDays}
                </h1>

                <p className="mt-6 text-6xl font-semibold">
                    Day streak
                </p>

                <p className="mt-16 max-w-200 text-4xl leading-relaxed text-white/65">
                    Consistency beats intensity.
                    One day at a time.
                </p>
            </div>

            {/* Footer */}
            <div className="w-full text-center">
                {displayName && (
                    <p className="mb-8 text-4xl text-white/70">
                        {displayName}
                    </p>
                )}

                <div className="mx-auto mb-10 h-px w-3/4 bg-white/20" />

                <p className="text-3xl text-white/50">
                    {currentStreak} days and counting
                </p>

                <p className="mt-8 text-3xl font-medium tracking-wide text-amber-300">
                    Learn. Grow. Stay consistent.
                </p>
            </div>
        </div>
    );
}