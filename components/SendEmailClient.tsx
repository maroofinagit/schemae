'use client'
import { useEffect, useState } from "react";
import { sendEmail } from "@/app/actions/admin";
import { toast } from "sonner";
import { getEmailTemplate } from "@/app/lib/emailTempelete";

export default function SendEmailClient({ email, name }: { email: string; name: string }) {

    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");
    const [loading, setLoading] = useState(false);

    const [preview, setPreview] = useState("");

    useEffect(() => {
        async function generatePreview() {

            const html = await getEmailTemplate({
                name,
                body,
            });

            setPreview(html);
        }

        generatePreview();
    }, [body, subject,]);

    const handleSend = async () => {
        if (!body) {
            toast.error("Please enter an email body");
            return;
        }

        if (!subject) {
            toast.error("Please enter an email subject");
            return;
        }

        try {
            setLoading(true);

            const res = await sendEmail({
                to: email,
                name: name,
                subject,
                body,
            });

            if (res.success) {
                toast.success("Email sent successfully!");
                setSubject("");
                setBody("");
            } else {
                toast.error("❌ Failed to send email");
            }
        } catch (err) {
            toast.error("❌ Something went wrong");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-screen overflow-y-visible pt-32 flex flex-col w-full items-center justify-center bg-[#f6f1eb] px-4">
            <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">

                <h1 className="text-xl font-semibold mb-4">
                    Send Email to {name} 🚀
                </h1>

                <input
                    type="text"
                    placeholder="Enter subject"
                    value={subject}
                    disabled={loading}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border p-2 rounded mb-3"
                />

                <textarea
                    placeholder="Enter email body"
                    value={body}
                    disabled={loading}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full border p-2 rounded mb-4"
                    rows={5}
                />

                <button
                    onClick={handleSend}
                    disabled={loading}
                    className={`w-full cursor-pointer disabled:hover:bg-green-700/75 disabled:bg-green-700/75 disabled:cursor-not-allowed bg-black text-white py-2 rounded hover:bg-green-700 hover:opacity-90 `}
                >
                    {loading ? "Sending..." : "Send Email"}
                </button>

            </div>

            <div className="bg-white p-6 rounded-xl shadow-md w-full mt-6">
                <h2 className="text-lg font-semibold mb-4">
                    Subject: {subject || "No subject provided"}
                </h2>
                <iframe srcDoc={preview} className="w-full h-100 border" title="Email Preview" />
            </div>
        </div>
    );
}