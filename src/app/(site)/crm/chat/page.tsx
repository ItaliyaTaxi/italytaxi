'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import ChatPanel from '@/components/crm/ChatPanel';
import { Loader2 } from 'lucide-react';

/**
 * Standalone live chat inbox.
 *
 * The same ChatPanel that is a tab inside the CRM dashboard. This route stays
 * because the admin notification email links straight to it, so a reply is one
 * click from the inbox. The dashboard tab is how you find it without a link.
 *
 * Gated on a Supabase session, the same mechanism /crm/login uses.
 */
export default function CrmChatPage() {
    const router = useRouter();
    const [authed, setAuthed] = useState<boolean | null>(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            if (!data.session) { router.replace('/crm/login'); setAuthed(false); }
            else setAuthed(true);
        });
    }, [router]);

    if (authed === null) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA]">
                <Loader2 className="w-6 h-6 animate-spin text-navy" />
            </div>
        );
    }
    if (!authed) return null;

    return (
        <div className="min-h-screen bg-[#F7F8FA] pt-36 md:pt-48 pb-10 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-2xl font-bold text-navy mb-5">Live chat</h1>
                <ChatPanel />
            </div>
        </div>
    );
}
