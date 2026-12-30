// Navbar.tsx (Server Component)
import { isAdmin } from "@/app/lib/isAdmin";
import NavbarClient from "./NavbarClient";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { countUnreadNotifications, getStreaks } from "@/app/actions/action";

export default async function Navbar() {
    const admin = await isAdmin(); // uses headers()
    const data = await auth.api.getSession({ headers: await headers() });

    if (!data?.session) {
        return <NavbarClient isAdmin={false} initialUser={null} unreadNotifications={0} />;
    }
    const unreadNotifications = await countUnreadNotifications(data.session.userId);
    const streak = await getStreaks(data.session.userId);

    const initialUser = {
        name: data.user.name || "User",
        email: data.user.email || "",
        image: data.user.image || "/avatar.png",
    };

    // const streakData = {
    //     currentStreak: streak?.currentStreak || 0,
    //     longestStreak: streak?.longestStreak || 0,
    //     lastActiveDate: streak?.lastActiveDate || null,
    //     calendarMonth: streak?.calendarMonth || new Date().getMonth() + 1,
    //     calendarYear: streak?.calendarYear || new Date().getFullYear(),
    //     activeDates: streak?.activeDates || [],
    // };

    return <NavbarClient isAdmin={admin} initialUser={initialUser} unreadNotifications={unreadNotifications}/>;
}