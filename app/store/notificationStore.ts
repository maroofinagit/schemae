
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
        id: string | null;
    };
}



type NotificationStore = {
    unreadNotificationsCount: number;
    streak: StreakData | null;
    setStreak: (streak: StreakData | null) => void;
    setUnreadNotificationsCount: (count: number) => void;
    decrementUnreadNotificationsCount: () => void;
    resetUnreadNotificationsCount: () => void;
    markAllNotificationsAsReadStore: () => void;
    studyRecap: StudyRecap | null;
    setStudyRecap: (
        recap: StudyRecap | null | ((prev: StudyRecap | null) => StudyRecap | null)
    ) => void;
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
    studyRecap: null,
    setStudyRecap: (recap) => set((prev) => ({
        studyRecap:
            typeof recap === "function" ? recap(prev.studyRecap) : recap,
    }))
}));
