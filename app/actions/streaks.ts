
"use server";

import { headers } from "next/headers";
import { auth } from "../lib/auth";
import { db } from "../lib/db";

export async function getUserStudyRecap(userId: string) {

    if (!userId) {
        throw new Error("User ID is required");
    }

    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session || session.session === null){
        throw new Error("Unauthorized");
    }

    const user = await db.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            createdAt: true,

            streaks: {
                select: {
                    id: true,
                    currentStreak: true,
                    longestStreak: true,
                    lastActiveDate: true,
                    activeDates: true,
                    calendarMonth: true,
                    calendarYear: true,
                },
            },

            exams: {
                select: {
                    id: true,
                    start_date: true,
                    end_date: true,
                    progress_percent: true,

                    exam: {
                        select: {
                            name: true,
                            subjects: {
                                select: {
                                    id: true,
                                    topics: {
                                        select: {
                                            id: true,
                                        },
                                    },
                                },
                            },
                        },
                    },

                    roadmap: {
                        select: {
                            progress: true,

                            milestones: {
                                select: {
                                    id: true,
                                    name: true,
                                    achieved: true,
                                },
                            },

                            phases: {
                                select: {
                                    id: true,
                                    phase_name: true,
                                    progress: true,

                                    weeks: {
                                        select: {
                                            id: true,
                                            progress: true,

                                            tasks: {
                                                select: {
                                                    id: true,
                                                    is_completed: true,
                                                    topics: {
                                                        select: {
                                                            id: true,
                                                            subject_id: true,
                                                        },
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },

                    tests: {
                        select: {
                            id: true,
                            type: true,
                            status: true,
                            totalMarks: true,

                            attempt: {
                                select: {
                                    score: true,
                                    totalMarks: true,
                                    percentage: true,
                                    isPassed: true,
                                    timeTaken: true,
                                    responses: true,
                                    completedAt: true,
                                },
                            },

                            questions: {
                                select: {
                                    id: true,
                                    topicId: true,
                                    topic: {
                                        select: {
                                            subject_id: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    });

    if (!user) {
        return null;
    }

    // ----------------------------------
    // 1. ROADMAP STATISTICS
    // ----------------------------------

    const allPhases = user.exams.flatMap(
        (exam) => exam.roadmap?.phases ?? []
    );

    const allWeeks = allPhases.flatMap(
        (phase) => phase.weeks
    );

    const allTasks = allWeeks.flatMap(
        (week) => week.tasks
    );

    const completedTasks = allTasks.filter(
        (task) => task.is_completed
    );

    const allMilestones = user.exams.flatMap(
        (exam) => exam.roadmap?.milestones ?? []
    );

    const achievedMilestones = allMilestones.filter(
        (milestone) => milestone.achieved
    );

    const completedPhases = allPhases.filter(
        (phase) => phase.progress >= 100
    );

    const completedWeeks = allWeeks.filter(
        (week) => week.progress >= 100
    );

    const roadmapProgress = allTasks.length
        ? Math.round(
            (completedTasks.length / allTasks.length) * 100
        )
        : user.exams.length
            ? Math.round(
                user.exams.reduce(
                    (sum, exam) =>
                        sum + (exam.progress_percent ?? 0),
                    0
                ) / user.exams.length
            )
            : 0;

    // ----------------------------------
    // 2. TEST STATISTICS
    // ----------------------------------

    const allTests = user.exams.flatMap(
        (exam) => exam.tests
    );

    const attemptedTests = allTests.filter(
        (test) => test.attempt !== null
    );

    const passedTests = attemptedTests.filter(
        (test) => test.attempt!.isPassed
    );

    const scores = attemptedTests.map(
        (test) => test.attempt!.percentage
    );

    const averageScore = scores.length
        ? scores.reduce((sum, score) => sum + score, 0)
        / scores.length
        : 0;

    const highestScore = scores.length
        ? Math.max(...scores)
        : 0;

    const lowestScore = scores.length
        ? Math.min(...scores)
        : 0;

    const testTimeSeconds = attemptedTests.reduce(
        (sum, test) => sum + test.attempt!.timeTaken,
        0
    );

    const totalMarksScored = attemptedTests.reduce(
        (sum, test) => sum + test.attempt!.score,
        0
    );

    const totalMarksAvailable = attemptedTests.reduce(
        (sum, test) => sum + test.attempt!.totalMarks,
        0
    );

    const questionsAnswered = attemptedTests.reduce(
        (sum, test) => {
            const responses = test.attempt!.responses;

            if (
                responses &&
                typeof responses === "object" &&
                !Array.isArray(responses)
            ) {
                return sum + Object.keys(responses).length;
            }

            return sum;
        },
        0
    );

    const questionsAttempted = attemptedTests.reduce(
        (sum, test) => sum + test.questions.length,
        0
    );

    // ----------------------------------
    // 3. PERFORMANCE TREND
    // ----------------------------------

    const chronologicalAttempts = [...attemptedTests]
        .sort(
            (a, b) =>
                a.attempt!.completedAt.getTime() -
                b.attempt!.completedAt.getTime()
        );

    const firstScore = chronologicalAttempts[0]
        ?.attempt?.percentage ?? null;

    const latestScore = chronologicalAttempts.length
        ? chronologicalAttempts[
            chronologicalAttempts.length - 1
        ].attempt!.percentage
        : null;

    const performanceImprovement =
        firstScore !== null &&
            latestScore !== null &&
            chronologicalAttempts.length >= 2
            ? Number((latestScore - firstScore).toFixed(2))
            : null;

    // ----------------------------------
    // 4. SUBJECT & TOPIC STATISTICS
    // ----------------------------------

    const allSubjects = user.exams.flatMap(
        (exam) => exam.exam.subjects
    );

    const allTopics = allSubjects.flatMap(
        (subject) => subject.topics
    );

    const coveredTopicIds = new Set<number>();
    const coveredSubjectIds = new Set<number>();

    // Topics from completed roadmap tasks
    for (const task of completedTasks) {
        for (const topic of task.topics) {
            coveredTopicIds.add(topic.id);
            coveredSubjectIds.add(topic.subject_id);
        }
    }

    // Topics from attempted test questions
    for (const test of attemptedTests) {
        for (const question of test.questions) {
            coveredTopicIds.add(question.topicId);
            coveredSubjectIds.add(
                question.topic.subject_id
            );
        }
    }

    // ----------------------------------
    // 5. TEST BREAKDOWN
    // ----------------------------------

    const testBreakdown = {
        weekly: attemptedTests.filter(
            (test) => test.type === "WEEKLY"
        ).length,

        phase: attemptedTests.filter(
            (test) => test.type === "PHASE"
        ).length,

        final: attemptedTests.filter(
            (test) => test.type === "FINAL"
        ).length,
    };

    // ----------------------------------
    // 6. STREAK & ACTIVITY
    // ----------------------------------

    const streak = user.streaks;

    // activeDates belongs to the stored calendar
    // month/year, not necessarily the entire history.

    const activeDates = streak?.activeDates ?? [];

    // ----------------------------------
    // 7. FINAL RESPONSE
    // ----------------------------------

    return {
        user: {
            id: user.id,
            name: user.name,
            memberSince: user.createdAt,
        },

        preparation: {
            examsEnrolled: user.exams.length,

            examNames: user.exams.map(
                (exam) => exam.exam.name
            ),

            totalSubjects: allSubjects.length,
            totalTopics: allTopics.length,
            topicsCovered: coveredTopicIds.size,
            subjectsCovered: coveredSubjectIds.size,
        },

        roadmap: {
            progress: roadmapProgress,

            totalTasks: allTasks.length,
            completedTasks: completedTasks.length,
            pendingTasks:
                allTasks.length - completedTasks.length,

            totalPhases: allPhases.length,
            completedPhases: completedPhases.length,

            totalWeeks: allWeeks.length,
            completedWeeks: completedWeeks.length,

            totalMilestones: allMilestones.length,
            achievedMilestones: achievedMilestones.length,
        },

        tests: {
            totalGenerated: allTests.filter(
                (test) => test.status === "generated"
            ).length,

            attempted: attemptedTests.length,
            passed: passedTests.length,
            failed: attemptedTests.length - passedTests.length,

            passRate: attemptedTests.length
                ? Number(
                    (
                        (passedTests.length /
                            attemptedTests.length) * 100
                    ).toFixed(1)
                )
                : 0,

            breakdown: testBreakdown,

            averageScore: Number(averageScore.toFixed(1)),
            highestScore,
            lowestScore,

            totalMarksScored,
            totalMarksAvailable,

            questionsAnswered,
            questionsAttempted,

            timeSpentSeconds: testTimeSeconds,
            timeSpentMinutes: Math.round(
                testTimeSeconds / 60
            ),

            performanceImprovement,
            firstScore,
            latestScore,
        },

        streak: {
            id: streak?.id ?? null,
            current: streak?.currentStreak ?? 0,
            longest: streak?.longestStreak ?? 0,
            lastActiveDate: streak?.lastActiveDate ?? null,

            activeDaysInStoredMonth: activeDates.length,
            activeDates,

            calendarMonth: streak?.calendarMonth ?? null,
            calendarYear: streak?.calendarYear ?? null,
        },
    };
}
