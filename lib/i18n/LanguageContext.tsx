'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language, TranslationKey } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('da');

  useEffect(() => {
    // Check for user-specific language preference first
    const userEmail = localStorage.getItem('user_email');
    const userLanguageKey = userEmail ? `language_${userEmail}` : 'language';

    const savedLanguage = localStorage.getItem(userLanguageKey) as Language;
    if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage);
    } else {
      // Default to Danish if no saved preference
      setLanguageState('da');
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);

    // Save to user-specific key if logged in, otherwise global
    const userEmail = localStorage.getItem('user_email');
    const userLanguageKey = userEmail ? `language_${userEmail}` : 'language';
    localStorage.setItem(userLanguageKey, lang);
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.da[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
