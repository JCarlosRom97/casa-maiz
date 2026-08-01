export const AlertNavigationPaths = {
  '/menu': 'Menu',
  '/legal/privacy_policy': 'Privacy'
} as const;

type AlertHref = keyof typeof AlertNavigationPaths;

export interface AlertAction {
  href: AlertHref;
  label: string;
}