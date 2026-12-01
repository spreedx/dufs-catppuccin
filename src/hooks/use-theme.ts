import { useEffect, useState } from 'react';
import { CATPPUCCIN, choose_theme, current_flavour, logo_svg, logo_tones, theme_choice } from '../common';
import { config } from '../config';
import type { ThemeChoiceType } from '../types';

const useTheme = () => {
  const [theme, set_theme] = useState(current_flavour);
  const [choice, set_choice] = useState(theme_choice);

  useEffect(() => {
    const observer = new MutationObserver(() => set_theme(current_flavour()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-flavour'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (config.logo.file) return;
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (favicon) favicon.href = `data:image/svg+xml,${encodeURIComponent(logo_svg(logo_tones(CATPPUCCIN[theme].mauve)))}`;
  }, [theme]);

  const select_theme = (next: ThemeChoiceType) => {
    choose_theme(next);
    set_choice(next);
  };

  return { theme, choice, select_theme };
};

export { useTheme };
