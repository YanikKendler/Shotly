'use client';

import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import auth from "@/Auth"

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    useEffect(() => {
        runAuth();
    }, [pathname]);

    const runAuth = async () => {
        if (pathname === '/callback') return;

        try {
            //AI generated - token refreshes notify subscribers (e.g. useAuthReady) instead of remounting the whole tree
            await auth.silentAuth();
        } catch (err: any) {
            if (err.error === 'login_required' || err.error === 'consent_required') {
                auth.logout();
                return;
            }
            console.error('Silent auth error:', err.error);
        }
    }

    return <>{children}</>;
}