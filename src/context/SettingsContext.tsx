import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'km';

interface SettingsContextType {
  language: Language;
  toggleLanguage: () => void;
  isDark: boolean;
  toggleDark: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [isDark, setIsDark] = useState(false);

  const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'km' : 'en'));
  const toggleDark = () => setIsDark((prev) => !prev);

  return (
    <SettingsContext.Provider
      value={{ language, toggleLanguage, isDark, toggleDark }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
