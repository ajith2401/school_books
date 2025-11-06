import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Language } from '@/types/database'

interface LanguageState {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'tamil',
      setLanguage: (lang) => set({ language: lang }),
      toggleLanguage: () =>
        set((state) => ({
          language: state.language === 'tamil' ? 'english' : 'tamil',
        })),
    }),
    {
      name: 'language-storage',
    }
  )
)
