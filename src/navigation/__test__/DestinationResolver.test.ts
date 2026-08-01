import { resolveDestination, ResolvedDestination } from '../DestinationResolver';

describe('DestinationResolver - resolveDestination', () => {
  // 1. Handling empty or null inputs
  it('should return "unsupported" if the input is undefined or empty', () => {
    expect(resolveDestination()).toEqual({ type: 'unsupported' });
    expect(resolveDestination('')).toEqual({ type: 'unsupported' });
  });

  // 2. External links
  it('should correctly resolve external links (http/https)', () => {
    const httpUrl = 'http://example.com';
    const httpsUrl = 'https://casamaiz.com';

    expect(resolveDestination(httpUrl)).toEqual({ type: 'external', url: httpUrl });
    expect(resolveDestination(httpsUrl)).toEqual({ type: 'external', url: httpsUrl });
  });

  // 3. Internal routes: Home (including string sanitization)
  it('should resolve the "Home" route ignoring spaces and uppercase letters', () => {
    const expectedResult: ResolvedDestination = { type: 'internal', routeName: 'Home' };

    expect(resolveDestination('/')).toEqual(expectedResult);
    expect(resolveDestination('/home')).toEqual(expectedResult);
    expect(resolveDestination('  /HOME  ')).toEqual(expectedResult); // Tests .trim().toLowerCase()
  });

  // 4. Internal routes: Menu
  it('should resolve the "Menu" route', () => {
    expect(resolveDestination('/menu')).toEqual({ type: 'internal', routeName: 'Menu' });
  });

  // 5. Internal routes: Reservations (multiple aliases)
  it('should resolve the "Reservations" route for its different aliases', () => {
    const expectedResult: ResolvedDestination = { type: 'internal', routeName: 'Reservations' };

    expect(resolveDestination('/reservas')).toEqual(expectedResult);
    expect(resolveDestination('/reservations')).toEqual(expectedResult);
  });

  // 6. Internal routes: Privacy (with parameter injection)
  it('should resolve the "Privacy" route and include its configuration parameters', () => {
    const expectedResult: ResolvedDestination = {
      type: 'internal',
      routeName: 'Privacy',
      params: { key: 'privacy_policy' },
    };

    expect(resolveDestination('/legal/privacy_policy')).toEqual(expectedResult);
    expect(resolveDestination('/privacy')).toEqual(expectedResult);
  });

  // 7. Fallback for unrecognized routes
  it('should return "unsupported" while keeping the original URL for unknown routes', () => {
    const unknownPath = '/profile/user';
    
    expect(resolveDestination(unknownPath)).toEqual({
      type: 'unsupported',
      url: unknownPath,
    });
  });
});