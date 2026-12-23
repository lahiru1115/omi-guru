// The app has no URLs of its own: every screen lives at "/". Analytics needs a page name for each
// one, so this maps the current screen to a path. It holds only the screen, never personal data.
import type { Screen } from '../store/navStore';

export type ScreenPath = { route: string; path: string };

/** `gameMode` is null when no game is in progress; a game always covers the screen (see App.tsx). */
export function screenPath(screen: Screen, gameMode: 'real' | 'practice' | null): ScreenPath {
  if (gameMode) return same(`/game/${gameMode}`);
  switch (screen.name) {
    case 'home':
      return same('/');
    case 'lesson':
      return { route: '/lesson/[id]', path: `/lesson/${screen.id}` };
    default:
      return same(`/${screen.name}`);
  }
}

function same(path: string): ScreenPath {
  return { route: path, path };
}
