"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { translations, Language } from '@/lib/translations';

const STORAGE_KEY = 'its-language';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: typeof translations['en'];
    /** True when the current URL is a dedicated, natively-Italian route (e.g. /it/...), as opposed to the EN site with the client-side language toggle set to 'it'. */
    isNativeItalianRoute: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
    language: 'en',
    setLanguage: () => {},
    t: translations.en,
    isNativeItalianRoute: false,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    // Dedicated Italian routes (/it or /it/...) are natively Italian content —
    // the nav/footer chrome must render in Italian here regardless of any
    // stored preference, and this is NOT the dynamic Google Translate toggle.
    const isNativeItalianRoute = pathname === '/it' || pathname.startsWith('/it/');

    /* Everyone starts in English; a returning visitor gets whatever they
       last picked from the nav toggle. There is no longer a chooser on
       arrival, so nothing has to track whether a choice was ever made —
       the bot sniffing that used to suppress the modal for crawlers went
       with it. */
    const [storedLanguage, setStoredLanguageState] = useState<Language>('en');

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
        // Reading a stored preference on mount is the ordinary use of an
        // effect; the rule flags the setState, but there is nowhere else a
        // browser-only value can be read. Same disable as ChatPanel.tsx.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (saved === 'en' || saved === 'it') setStoredLanguageState(saved);
    }, []);

    const language: Language = isNativeItalianRoute ? 'it' : storedLanguage;

    const setLanguage = (lang: Language) => {
        setStoredLanguageState(lang);
        localStorage.setItem(STORAGE_KEY, lang);
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t: translations[language], isNativeItalianRoute }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
