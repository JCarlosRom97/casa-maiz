export type AppRoute = 'Home' | 'Menu' | 'Reservations' | 'Privacy';

/**
 * Normalized result representing a parsed CMS action destination.
 */
export interface ResolvedDestination {
  type: 'internal' | 'external' | 'unsupported';
  routeName?: AppRoute;
  params?: Record<string, any>;
  url?: string;
}

/**
 * Parses raw CMS URL paths/deep-links into strongly-typed internal routes or external URLs.
 * Serves as a defensive abstraction layer between CMS payload strings and React Navigation.
 */
export const resolveDestination = (urlPath?: string): ResolvedDestination => {
  if (!urlPath) return { type: 'unsupported' };

  if (urlPath.startsWith('http://') || urlPath.startsWith('https://')) {
    return { type: 'external', url: urlPath };
  }

  const cleanPath = urlPath.trim().toLowerCase();

  switch (cleanPath) {
    case '/':
    case '/home':
      return { type: 'internal', routeName: 'Home' };
    case '/menu':
      return { type: 'internal', routeName: 'Menu' };
    case '/reservas':
    case '/reservations':
      return { type: 'internal', routeName: 'Reservations' };
    case '/legal/privacy_policy':
    case '/privacy':
      return { 
        type: 'internal', 
        routeName: 'Privacy', 
        params: { key: 'privacy_policy' } 
      };
    default:
      // Fallback for unhandled/legacy routes to avoid app navigation crashes
      return { type: 'unsupported', url: urlPath };
  }
};