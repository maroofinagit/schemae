// app/(auth)/layout.tsx

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import { UserProvider } from "@/app/context/userContext";
import { getCurrentUser } from "@/app/actions/action";
import StreakToast from "@/components/StreakNotification";
import { getUserStudyRecap } from "../actions/streaks";
import Navbar from "@/components/Navbar";

export default async function AuthenticatedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const data = await auth.api.getSession({
        headers: await headers(),
    });

    if (!data?.session) {
        console.log("No session found. Redirecting to /signin");
        redirect("/signin");
    }

    if (data?.user.emailVerified === false) {
        console.log("Email not verified. Redirecting to /verify-email");
        redirect("/verify-email");
    }

    const user = await getCurrentUser(data.session.userId);

    if (user === null) {
        redirect("/signin");
    }

    const studyRecap = await getUserStudyRecap(user.id);

    return (
        <UserProvider user={user} studyRecap={studyRecap}>
            <StreakToast userId={user.id} />
            {children}
        </UserProvider>
    );
}