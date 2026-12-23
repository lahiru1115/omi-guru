import { describe, expect, it } from 'vitest';
import { screenPath } from '../../src/ui/screenPath';

describe('screenPath', () => {
  it('names each screen', () => {
    expect(screenPath({ name: 'home' }, null).path).toBe('/');
    expect(screenPath({ name: 'lessons' }, null).path).toBe('/lessons');
    expect(screenPath({ name: 'settings' }, null).path).toBe('/settings');
  });

  it('groups lessons under one route', () => {
    expect(screenPath({ name: 'lesson', id: 'abc' }, null)).toEqual({
      route: '/lesson/[id]',
      path: '/lesson/abc',
    });
  });

  it('a game in progress wins over the screen behind it', () => {
    expect(screenPath({ name: 'lessons' }, 'practice').path).toBe('/game/practice');
    expect(screenPath({ name: 'home' }, 'real').path).toBe('/game/real');
  });
});
