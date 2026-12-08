import React, { createContext, useContext, useState, useEffect } from 'react';
import { safeGetJSON, safeSetJSON } from '@/lib/storage';
import {
    TEAMS, MATCHES, POINTS_TABLE, VENUES, ACCOMMODATION, FOOD_SPOTS, TRANSPORT, CONTACTS, GALLERY_IMAGES, RULES,
    type Team, type Match, type PointEntry
} from '@/data/mockData';

interface DataContextType {
    teams: Team[];
    matches: Match[];
    pointsTable: PointEntry[];
    venues: any[];
    accommodation: any[];
    foodSpots: any[];
    transport: any[];
    contacts: any[];
    galleryImages: any[];
    rules: string[];

    // Actions
    addMatch: (match: Match) => void;
    updateMatch: (match: Match) => void;
    deleteMatch: (id: string) => void;

    // Setters
    setTeams: React.Dispatch<React.SetStateAction<Team[]>>;
    setPointsTable: React.Dispatch<React.SetStateAction<PointEntry[]>>;
    setVenues: React.Dispatch<React.SetStateAction<any[]>>;
    setAccommodation: React.Dispatch<React.SetStateAction<any[]>>;
    setFoodSpots: React.Dispatch<React.SetStateAction<any[]>>;
    setTransport: React.Dispatch<React.SetStateAction<any[]>>;
    setContacts: React.Dispatch<React.SetStateAction<any[]>>;
    setGalleryImages: React.Dispatch<React.SetStateAction<any[]>>;
    setRules: React.Dispatch<React.SetStateAction<string[]>>;

    // Quick Links
    quickLinks: any[];
    setQuickLinks: React.Dispatch<React.SetStateAction<any[]>>;

    // Feedback
    feedback: any[];
    addFeedback: (item: any) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial Quick Links Data
const INITIAL_QUICK_LINKS = [
    { id: '1', label: "Schedule", path: "/schedule", color: "bg-blue-100 text-blue-600", iconName: "Calendar" },
    { id: '2', label: "Venue", path: "/venue", color: "bg-emerald-100 text-emerald-600", iconName: "MapPin" },
    { id: '3', label: "Accommodation", path: "/accommodation", color: "bg-purple-100 text-purple-600", iconName: "Building" },
    { id: '4', label: "Food", path: "/food", color: "bg-orange-100 text-orange-600", iconName: "Utensils" },
    { id: '5', label: "Transport", path: "/transport", color: "bg-indigo-100 text-indigo-600", iconName: "Bus" },
    { id: '6', label: "Contacts", path: "/contacts", color: "bg-teal-100 text-teal-600", iconName: "Phone" },
    { id: '7', label: "Emergency", path: "/emergency", color: "bg-red-100 text-red-600", iconName: "AlertTriangle" },
    { id: '8', label: "Discover", path: "/discover", color: "bg-amber-100 text-amber-600", iconName: "Trophy" },
];

const QUICK_LINKS_VERSION = '2.1'; // Increment this to force cache refresh

export function DataProvider({ children }: { children: React.ReactNode }) {
    // Initialize state from localStorage or mockData safely
    const [teams, setTeams] = useState<Team[]>(() => safeGetJSON('teams_v2', TEAMS));
    const [matches, setMatches] = useState<Match[]>(() => safeGetJSON('matches', MATCHES));
    const [pointsTable, setPointsTable] = useState<PointEntry[]>(() => safeGetJSON('pointsTable', POINTS_TABLE));
    const [venues, setVenues] = useState(() => safeGetJSON('venues', VENUES));
    const [accommodation, setAccommodation] = useState(() => safeGetJSON('accommodation', ACCOMMODATION));
    const [foodSpots, setFoodSpots] = useState(() => safeGetJSON('foodSpots', FOOD_SPOTS));
    const [transport, setTransport] = useState(() => safeGetJSON('transport', TRANSPORT));
    const [contacts, setContacts] = useState(() => safeGetJSON('contacts', CONTACTS));
    const [galleryImages, setGalleryImages] = useState(() => safeGetJSON('galleryImages', GALLERY_IMAGES));
    const [rules, setRules] = useState(() => safeGetJSON('rules', RULES));

    const [quickLinks, setQuickLinks] = useState(() => {
        const savedVersion = localStorage.getItem('quickLinksVersion');
        if (savedVersion !== QUICK_LINKS_VERSION) {
            try {
                localStorage.setItem('quickLinksVersion', QUICK_LINKS_VERSION);
            } catch {
                // Ignore restricted storage
            }
            safeSetJSON('quickLinks', INITIAL_QUICK_LINKS);
            return INITIAL_QUICK_LINKS;
        }
        return safeGetJSON('quickLinks', INITIAL_QUICK_LINKS);
    });

    // Persist to localStorage whenever state changes
    useEffect(() => { safeSetJSON('teams_v2', teams); }, [teams]);
    useEffect(() => { safeSetJSON('matches', matches); }, [matches]);
    useEffect(() => { safeSetJSON('pointsTable', pointsTable); }, [pointsTable]);
    useEffect(() => { safeSetJSON('venues', venues); }, [venues]);
    useEffect(() => { safeSetJSON('accommodation', accommodation); }, [accommodation]);
    useEffect(() => { safeSetJSON('foodSpots', foodSpots); }, [foodSpots]);
    useEffect(() => { safeSetJSON('transport', transport); }, [transport]);
    useEffect(() => { safeSetJSON('contacts', contacts); }, [contacts]);
    useEffect(() => { safeSetJSON('galleryImages', galleryImages); }, [galleryImages]);
    useEffect(() => { safeSetJSON('rules', rules); }, [rules]);
    useEffect(() => { safeSetJSON('quickLinks', quickLinks); }, [quickLinks]);

    const [feedback, setFeedback] = useState<any[]>(() => safeGetJSON('feedback', []));

    useEffect(() => { safeSetJSON('feedback', feedback); }, [feedback]);

    // Actions
    const addMatch = (match: Match) => {
        setMatches([...matches, match]);
    };

    const updateMatch = (updatedMatch: Match) => {
        setMatches(matches.map(m => m.id === updatedMatch.id ? updatedMatch : m));
    };

    const deleteMatch = (id: string) => {
        setMatches(matches.filter(m => m.id !== id));
    };

    const addFeedback = (item: any) => {
        setFeedback([item, ...feedback]);
    };

    return (
        <DataContext.Provider value={{
            teams, matches, pointsTable, venues, accommodation, foodSpots, transport, contacts, galleryImages, rules, quickLinks, feedback,
            addMatch, updateMatch, deleteMatch, addFeedback,
            setTeams, setPointsTable, setVenues, setAccommodation, setFoodSpots, setTransport, setContacts, setGalleryImages, setRules, setQuickLinks
        }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}
