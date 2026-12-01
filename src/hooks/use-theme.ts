import { useEffect, useState } from 'react';
import { choose_theme, current_flavour, theme_choice } from '../common';
import type { ThemeChoiceType } from '../types';

const useTheme = () => {
  const [theme, set_theme] = useState(current_flavour);
  const [choice, set_choice] = useState(theme_choice);

  useEffect(() => {
    const observer = new MutationObserver(() => set_theme(current_flavour()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-flavour'] });
    return () => observer.disconnect();
  }, []);

  const select_theme = (next: ThemeChoiceType) => {
    choose_theme(next);
    set_choice(next);
  };

  return { theme, choice, select_theme };
};

export { useTheme };
