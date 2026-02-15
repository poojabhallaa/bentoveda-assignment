"use client";

import { useState, useEffect } from 'react';

/**
 * Custom hook to detect if the application is running inside BentoShell.
 * @returns {boolean} True if 'BentoShell' is detected in the user agent.
 */
export function useBentoShell() {
    const [isApp, setIsApp] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined' && navigator.userAgent.includes('BentoShell')) {
            setIsApp(true);
            console.log('Running in BentoShell');
        }
    }, []);

    return isApp;
}
