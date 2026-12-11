'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { locales, getTranslation } from '@/i18n';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [locale] = useState('en');

    const setLocale = useCallback(() => {
        // English-only canonical experience until full multi-locale dictionaries are complete
    }, []);

    const t = useCallback((key) => {
        return getTranslation('en', key);
    }, []);

    const dir = locales[locale]?.dir || 'ltr';
    const isRTL = dir === 'rtl';

    useEffect(() => {
        document.documentElement.setAttribute('lang', 'en');
        document.documentElement.setAttribute('dir', 'ltr');
    }, []);

    return (
        <LanguageContext.Provider value={{ locale, setLocale, t, dir, isRTL }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        return {
            locale: 'en',
            setLocale: () => { },
            t: (key) => key,
            dir: 'ltr',
            isRTL: false,
        };
    }
    return context;
}
