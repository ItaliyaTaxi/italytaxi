"use client";

import TaxiButton from './TaxiButton';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function StickyBookNow() {
    const [isVisible, setIsVisible] = useState(false);
    const { t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            const mobile = window.innerWidth < 1024;
            const scrolled = window.scrollY > 300;
            setIsVisible(mobile && scrolled);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    /* Tell the floating buttons we are on screen so they can lift clear of
       this bar — see the rules in globals.css. Cleared on unmount so a route
       change cannot strand the offset. */
    useEffect(() => {
        if (isVisible) document.body.dataset.stickyCta = '1';
        else delete document.body.dataset.stickyCta;
        return () => { delete document.body.dataset.stickyCta; };
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <div className="itx-sticky-cta fixed bottom-0 left-0 right-0 z-[100] p-4 lg:hidden animate-slide-up">
            <TaxiButton
                href="/book-now"
                className="w-full"
            >
                {t.sticky.bookNow}
            </TaxiButton>
        </div>
    );
}
