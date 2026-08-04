// navigation/types.ts

import { NavigationProp } from '@react-navigation/native';

export type RootStackParamList = {
  Home: undefined;
  Menu: undefined;
  Privacy: undefined;
};

export type RootNavigationProp =
  NavigationProp<RootStackParamList>;