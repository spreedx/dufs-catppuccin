const CREDENTIALS_KEY = 'strata-auth';

const get_credentials = () => sessionStorage.getItem(CREDENTIALS_KEY);

const set_credentials = (credentials: string) => sessionStorage.setItem(CREDENTIALS_KEY, credentials);

const clear_credentials = () => sessionStorage.removeItem(CREDENTIALS_KEY);

const encode_credentials = (user: string, pass: string) => btoa(String.fromCharCode(...new TextEncoder().encode(`${user}:${pass}`)));

const auth_headers = (credentials = get_credentials()): Record<string, string> => (credentials ? { Authorization: `Basic ${credentials}` } : {});

// a LOGOUT request (dufs answers 401) sent with only a user name replaces the login the browser cached from its own sign-in prompt
const forget_browser_login = (url: string, user: string) =>
  new Promise<void>(resolve => {
    const xhr = new XMLHttpRequest();
    xhr.open('LOGOUT', url, true, user);
    xhr.onloadend = () => resolve();
    xhr.send();
  });

// sign-in handled in front of dufs (a reverse proxy with its own login): ask it to end the session
const end_site_session = (url: string) => fetch(url, { method: 'POST', credentials: 'same-origin' });

const auth_fetch = (url: string, init: RequestInit = {}, credentials = get_credentials()) =>
  fetch(url, { ...init, headers: { ...(init.headers as Record<string, string>), ...auth_headers(credentials) } });

export { auth_fetch, auth_headers, clear_credentials, encode_credentials, end_site_session, forget_browser_login, get_credentials, set_credentials };
