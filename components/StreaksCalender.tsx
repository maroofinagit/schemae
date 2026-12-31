"use client";

import { Check, Flame } from "lucide-react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

interface StreakCalendarProps {
    currentMonth: Date;
    activeDates: number[];
    lastActiveDate: Date | string;
    today?: Date;
}

export function StreakCalendar({
    currentMonth,
    activeDates,
    today = new Date(),
}: StreakCalendarProps) {

    const router = useRouter();

    const handleFullStreakClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        //close the popover and navigate to the streaks page
        setOpen(false);
        router.push("/dashboard/streaks");
    };

    const [open, setOpen] = useState(false);

    const isStreakActiveToday = activeDates.includes(today.getDate());

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    size="icon"
                    className="rounded-full cursor-pointer relative"
                    aria-label="View learning calendar"
                >
                    <Flame className="size-6" />
                    {!isStreakActiveToday ? (
                        <span className="absolute top-1 -right-1 h-3 aspect-square rounded-full bg-red-500 border-2 border-white" />
                    ) : (
                        <FaCheckCircle className="absolute top-1 -right-1 h-3 aspect-square text-green-600 size-5" />
                    )
                    }
                </Button>
            </PopoverTrigger>

            <PopoverContent align="end" className="w-auto p-3">
                <div className="mb-4 flex flex-col items-start gap-1 px-2">
                    <h3 className="font-semibold">
                        Your Monthly Streaks
                    </h3>

                    <p className="text-sm font-medium text-muted-foreground">
                        {format(today, "MMMM dd, yyyy")}
                    </p>
                </div>

                <Calendar
                    mode="single"
                    month={currentMonth}
                    today={today}
                    hideNavigation
                    showOutsideDays={false}
                    modifiers={{
                        active: (date) =>
                            activeDates.includes(date.getDate()),
                    }}
                />

                <div className="mt-3 flex items-center gap-4 border-t pt-3">
                    <div className="flex items-center gap-2">
                        <span className="size-2.5 rounded-sm bg-green-600" />
                        <span className="text-xs text-muted-foreground">
                            Active day
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="size-2.5 rounded-sm bg-blue-600" />
                        <span className="text-xs text-muted-foreground">
                            Today
                        </span>
                    </div>

                    <Button className="ml-auto text-sm font-medium text-gray-700 bg-gray-400/20 cursor-pointer hover:bg-gray-700 hover:text-white transition-colors duration-200 ease-in-out"
                        onClick={handleFullStreakClick}
                    >
                        Full Streak
                    </Button>
                </div>
            </PopoverContent>
        </Popover>
    );
}