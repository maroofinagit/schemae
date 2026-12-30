import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import { getStreaks } from "@/app/actions/action";
import StreaksClient from "@/components/StreaksClient";

export default async function StreaksPage() {
    const data = await auth.api.getSession({
        headers: await headers(),
    });


    if (!data?.session) redirect("/signin");

    return <StreaksClient/>;
}
