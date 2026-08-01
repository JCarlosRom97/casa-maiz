// Interface reflecting the true CMS JSON structure
interface NavigationDestination {
  key: string;
  label: string;
  path: string;
  supportedPlatforms: string[];
}

interface NavigationItem {
  label: string;
  icon?: string;
  highlighted?: boolean;
  destination: NavigationDestination;
}

export interface CMSNavigationData {
  id?: string;
  key?: string;
  name?: string;
  items?: NavigationItem[];
}