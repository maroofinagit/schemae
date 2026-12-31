"use client";

import { useRef, useState } from "react";
import { toBlob } from "html-to-image";
import { Download, MessageCircle, Share2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import StreakShareCard from "./StreakShareCard";
import { useUser } from "@/app/context/userContext";
import { FaFacebook, FaInstagram, FaWhatsapp, FaX, FaXTwitter } from "react-icons/fa6";
import { useNotificationStore } from "@/app/store/notificationStore";

export default function StreakShare({

}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const { studyRecap } = useNotificationStore();
   
    console.log("StreakShare studyRecap:", studyRecap);

    const generateImage = async () => {
        if (!cardRef.current) {
            throw new Error("Share card is not ready.");
        }

        const blob = await toBlob(cardRef.current, {
            pixelRatio: 1,
            width: 1080,
            height: 1920,
            cacheBust: true,
        });

        if (!blob) {
            throw new Error("Could not generate image.");
        }

        return blob;
    };

    const downloadImage = async () => {
        try {
            setLoading(true);

            const blob = await generateImage();
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `schemae-${studyRecap?.streak.longest}-day-streak.png`;
            link.click();

            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Image download failed:", error);
        } finally {
            setLoading(false);
        }
    };

    const shareImage = async () => {
        try {
            setLoading(true);

            const blob = await generateImage();

            const file = new File(
                [blob],
                `schemae-${studyRecap?.streak.longest}-day-streak.png`,
                { type: "image/png" }
            );

            if (
                navigator.share &&
                navigator.canShare?.({ files: [file] })
            ) {
                await navigator.share({
                    files: [file],
                    title: "My Schemae achievement",
                    text: `I unlocked a ${studyRecap?.streak.longest}-day learning streak!`,
                });
            } else {
                // Fallback for unsupported browsers
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");

                link.href = url;
                link.download = `schemae-${studyRecap?.streak.longest}-day-streak.png`;
                link.click();

                URL.revokeObjectURL(url);
            }
        } catch (error) {
            if (error instanceof Error && error.name === "AbortError") {
                return;
            }

            console.error("Image sharing failed:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Button onClick={() => setOpen(true) } className="h-11 gap-2 cursor-pointer bg-transparent text-black border border-black hover:bg-black hover:text-white transition-colors duration-200 ease-in-out">
                <Share2 className="mr-2 size-5" />
                Share achievement
            </Button>



            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-lg gap-0 overflow-hidden">

                    {/* Header */}
                    <div className="px-2 pb-2 text-center">
                        <DialogHeader className="space-y-1">
                            <DialogTitle className="text-xl font-semibold">
                                Your study recap
                            </DialogTitle>
                            <DialogDescription className="text-sm">
                                Share your streak achievement with friends and family and celebrate your progress!
                            </DialogDescription>
                        </DialogHeader>
                    </div>

                    {/* Story Preview */}
                    <div className="flex justify-center bg-muted/40 px-4 py-5">
                        <div className="h-120 w-67.5 overflow-hidden rounded-xl bg-background shadow-lg ring-1 ring-border/50">
                            <div
                                style={{
                                    width: 1080,
                                    height: 1920,
                                    transform: "scale(0.25)",
                                    transformOrigin: "top left",
                                }}
                            >
                                {studyRecap && (
                                    <StreakShareCard recap={studyRecap} cardRef={cardRef} />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="px-6 pb-5 pt-5">
                        <div className="flex items-center gap-3">
                            <Button
                                onClick={downloadImage}
                                disabled={loading}
                                className="h-11 flex-1 gap-2 cursor-pointer"
                            >
                                <Download className="size-4" />
                                Download image
                            </Button>

                            <Button
                               
                                onClick={shareImage}
                                disabled={loading}
                                className="h-11 flex-1 gap-2 cursor-pointer bg-transparent text-black border border-black hover:bg-black hover:text-white transition-colors duration-200 ease-in-out"
                            >
                                <Share2 className="size-4" />
                                Share
                            </Button>
                        </div>

                        <div className="mt-6 flex items-center justify-center gap-x-8 text-muted-foreground">
                            <FaInstagram className="size-6" />

                            <FaWhatsapp className="size-6" />

                            <FaFacebook className="size-6" />

                            <FaXTwitter className="size-6" />
                        </div>
                    </div>
                </DialogContent>
            </Dialog>


        </>
    );
}