import { CATPPUCCIN, anchor_of, base_name, btn, cx, dir_url, home_url, is_root, palette_of, route_url } from '../common';
import { ChevronDownIcon, LoginIcon, SearchIcon, UserIcon } from './icons';
import { Logo } from './logo';
import type { HeaderPropsType } from '../types';

const Header = ({ data, route, theme, search_ref, on_navigate, theme_choice, on_theme_menu, on_account, on_sign_in }: HeaderPropsType) => {
  const here = dir_url(data.href);
  return (
    <header className="sticky top-0 z-20 h-14 bg-bg/80 backdrop-blur-xl border-b border-border">
      <div className="wrap h-full flex items-center gap-3">
        <a
          href={home_url()}
          onClick={event => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey) return;
            event.preventDefault();
            on_navigate(home_url());
          }}
          className="tap shrink-0 rounded-md p-0.5 -m-0.5 focus-visible:outline-2 focus-visible:outline-accent"
          aria-label="Home"
        >
          <Logo className="w-6 h-6" />
        </a>

        <div className="flex-1 flex justify-center min-w-0">
          {data.allow_search && (
            <form
              role="search"
              className="relative w-full max-w-md"
              onSubmit={event => {
                event.preventDefault();
                const q = search_ref.current?.value.trim() ?? '';
                search_ref.current?.blur();
                on_navigate(route_url(here, { q }));
              }}
            >
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-dim pointer-events-none" />
              <input
                ref={search_ref}
                key={route.q}
                type="search"
                enterKeyHint="search"
                defaultValue={route.q}
                placeholder={is_root(data.href) ? 'Search everything' : `Search in ${base_name(data.href)}`}
                onKeyDown={event => {
                  if (event.key !== 'Escape') return;
                  event.currentTarget.value = '';
                  event.currentTarget.blur();
                }}
                className="peer w-full h-9 pl-9 pr-9 bg-surface border border-border rounded-lg text-[0.92857143rem] text-text outline-none transition-colors focus:border-accent placeholder:text-dim [&::-webkit-search-cancel-button]:hidden"
              />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[0.71428571rem] font-mono text-dim border border-border rounded px-1.5 py-px max-sm:hidden peer-focus:hidden pointer-events-none">
                /
              </kbd>
            </form>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={event => on_theme_menu(...anchor_of(event))}
            className={cx(btn.ghost, 'max-sm:w-9 max-sm:h-9 sm:px-2')}
            aria-haspopup="menu"
            aria-label={`Theme: ${theme_choice === 'system' ? `System (${CATPPUCCIN[theme].name})` : CATPPUCCIN[theme].name}`}
            title="Theme"
          >
            <span className="w-3.5 h-3.5 rounded-full border-2 shrink-0" style={{ background: palette_of(theme).surface, borderColor: palette_of(theme).accent }} />
            <span className="max-sm:hidden">{theme_choice === 'system' ? 'System' : CATPPUCCIN[theme].name}</span>
            <ChevronDownIcon className="w-3 h-3 max-sm:hidden" />
          </button>
          {data.user ? (
            <button
              onClick={event => on_account(...anchor_of(event))}
              className={cx(btn.base, 'h-8 max-sm:h-9 max-sm:w-9 sm:px-2.5 text-accent bg-accent-dim hover:bg-accent/20')}
              aria-label={`Account: ${data.user}`}
            >
              <UserIcon className="w-4 h-4" />
              <span className="max-sm:hidden font-mono">{data.user}</span>
            </button>
          ) : (
            <button onClick={on_sign_in} className={cx(btn.outline, btn.icon, 'sm:w-auto sm:px-3')} aria-label="Sign in">
              <LoginIcon className="w-3.5 h-3.5" />
              <span className="max-sm:hidden">Sign in</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export { Header };
