import { useState, useEffect } from "react";
import { safeGetJSON, safeSetJSON } from "@/lib/storage";

export interface Announcement {
    id: string;
    title: string;
    message: string;
    type: "info" | "important" | "update";
    timestamp: string;
}

export const useAnnouncements = () => {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);

    useEffect(() => {
        const defaultAnnouncements: Announcement[] = [
            {
                id: "1",
                title: "Welcome to the Tournament",
                message: "The South Zone Men's Cricket Tournament 2026-27 is officially open!",
                type: "info",
                timestamp: new Date().toISOString()
            }
        ];
        setAnnouncements(safeGetJSON<Announcement[]>("announcements", defaultAnnouncements));
    }, []);

    const save = (newAnnouncements: Announcement[]) => {
        setAnnouncements(newAnnouncements);
        safeSetJSON("announcements", newAnnouncements);
    };

    const addAnnouncement = (ann: Omit<Announcement, "id" | "timestamp">) => {
        const newAnn = {
            ...ann,
            id: Date.now().toString(),
            timestamp: new Date().toISOString()
        };
        save([newAnn, ...announcements]);
    };

    const deleteAnnouncement = (id: string) => {
        save(announcements.filter(a => a.id !== id));
    };

    return { announcements, addAnnouncement, deleteAnnouncement };
};
