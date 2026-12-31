"use client";

import {
    createContext,
    useContext,
    useState,
    ReactNode,
    useEffect,
} from "react";
import { useNotificationStore } from "../store/notificationStore";

type UserContextType = {
    id: string;
    name: string | null;
    email: string | null;
    soundEnabled: boolean;
    setSoundEnabled: (enabled: boolean) => void;
    studyRecap?: StudyRecap | null;
};

export interface StudyRecap {
    user: {
        id: string;
        name: string | null;
        memberSince: string | Date;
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
        id: string | null;
        current: number;
        longest: number;
        lastActiveDate: Date | null;
        activeDaysInStoredMonth: number;
        activeDates: number[]; 
        calendarMonth: number | null;
        calendarYear: number | null;
    };
}

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({
    children,
    user,
    studyRecap,
}: {
    children: ReactNode;
    user: {
        email: string | null;
        id: string;
        name: string | null;
        soundEnabled: boolean;
        streaks: {
            activeDates: number[];
            calendarMonth: number;
            calendarYear: number;
            currentStreak: number;
            id: string;
            lastActiveDate: Date;
            longestStreak: number;
            todayStudyNote: string | null;
        } | null;
    };
    studyRecap: StudyRecap | null;
}) {
    const [soundEnabled, setSoundEnabled] = useState(
        user.soundEnabled
    );

    const { setStreak, setStudyRecap } = useNotificationStore();

    useEffect(() => {
        setStreak(user.streaks);
        setStudyRecap(studyRecap);
    }, [user.streaks, setStreak]);

    return (
        <UserContext.Provider
            value={{
                id: user.id,
                name: user.name,
                email: user.email,
                soundEnabled,
                setSoundEnabled,
                studyRecap,
            }}
        >
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error(
            "useUser must be used inside UserProvider"
        );
    }

    return context;
}