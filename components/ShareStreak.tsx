"use client";

import { useRef, useState } from "react";
import { toBlob } from "html-to-image";
import { Download, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import StreakShareCard from "./StreakShareCard";

interface StreakShareProps {
    currentStreak: number;
    milestoneDays: number;
    displayName?: string;
}

export default function StreakShare({
    currentStreak,
    milestoneDays,
    displayName,
}: StreakShareProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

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
            link.download = `schemae-${milestoneDays}-day-streak.png`;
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
                `schemae-${milestoneDays}-day-streak.png`,
                { type: "image/png" }
            );

            if (
                navigator.share &&
                navigator.canShare?.({ files: [file] })
            ) {
                await navigator.share({
                    files: [file],
                    title: "My Schemae achievement",
                    text: `I unlocked a ${milestoneDays}-day learning streak!`,
                });
            } else {
                // Fallback for unsupported browsers
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");

                link.href = url;
                link.download = `schemae-${milestoneDays}-day-streak.png`;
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
            <Button onClick={() => setOpen(true)}>
                <Share2 className="mr-2 size-4" />
                Share achievement
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>
                            Share your achievement
                        </DialogTitle>
                    </DialogHeader>

                    {/* Preview */}
                    <div className="mx-auto h-120 w-67.5 overflow-hidden rounded-xl border">
                        <div
                            style={{
                                width: 1080,
                                height: 1920,
                                transform: "scale(0.25)",
                                transformOrigin: "top left",
                            }}
                        >
                            <StreakShareCard
                                cardRef={{ current: null }}
                                currentStreak={currentStreak}
                                milestoneDays={milestoneDays}
                                displayName={displayName}
                            />
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                        <Button
                            className="flex-1"
                            onClick={downloadImage}
                            disabled={loading}
                        >
                            <Download className="mr-2 size-4" />
                            Download
                        </Button>

                        <Button
                            className="flex-1"
                            onClick={shareImage}
                            disabled={loading}
                        >
                            <Share2 className="mr-2 size-4" />
                            Share
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Actual 1080 × 1920 element used for PNG export */}
            <div className="pointer-events-none fixed -left-500 top-0">
                <StreakShareCard
                    cardRef={cardRef}
                    currentStreak={currentStreak}
                    milestoneDays={milestoneDays}
                    displayName={displayName}
                />
            </div>
        </>
    );
}