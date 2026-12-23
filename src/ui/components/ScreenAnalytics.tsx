// Vercel Web Analytics: one anonymous page view per screen (SPEC §11). Off in development and on
// localhost, where Vercel's script doesn't exist. Offline it simply fails to load; the app is unaffected.
import { Analytics } from '@vercel/analytics/react';
import { useGameStore } from '../../store/gameStore';
import { useNavStore } from '../../store/navStore';
import { screenPath } from '../screenPath';

const ENABLED = import.meta.env.PROD && location.hostname !== 'localhost';

export function ScreenAnalytics() {
  const screen = useNavStore((s) => s.screen);
  const gameMode = useGameStore((s) => (s.game ? s.mode : null));
  if (!ENABLED) return null;
  return <Analytics mode="production" {...screenPath(screen, gameMode)} />;
}
