import { create } from 'zustand';

type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
  initializeTheme: () => void;
}

// Helper to get initial theme from localStorage or system preference
const getInitialTheme = (): Theme => {
  if (typeof window !== 'undefined' && localStorage.getItem('theme')) {
    return localStorage.getItem('theme') as Theme;
  }
  // Check system preference if no localStorage item is found
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'light', // Initial default state before hydration
  
  initializeTheme: () => {
    const initialTheme = getInitialTheme();
    set({ theme: initialTheme });
    // Apply the initial class to the <html> tag
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },

  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      
      // 1. Update localStorage
      localStorage.setItem('theme', newTheme);

      // 2. Update the <html> class (Tailwind CSS mechanism)
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      // 3. Update Zustand state
      return { theme: newTheme };
    });
  },
}));