import {
  NavigatorScreenParams,
  CompositeScreenProps,
} from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { DrawerScreenProps as NativeDrawerScreenProps } from '@react-navigation/drawer';
import { BottomTabScreenProps as NativeBottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type RootStackParamList = {
  index: NavigatorScreenParams<DrawerParamList>;
  'global-screen-1': undefined;
  'global-screen-2': undefined;
  'global-screen-3': undefined;
  'global-screen-4': undefined;
};

export type DrawerParamList = {
  main: NavigatorScreenParams<BottomTabParamList>;
};

export type BottomTabParamList = {
  dashboard: undefined;
  analytics: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type DrawerScreenProps<T extends keyof DrawerParamList> =
  NativeDrawerScreenProps<DrawerParamList, T>;

export type BottomTabScreenProps<T extends keyof BottomTabParamList> =
  NativeBottomTabScreenProps<BottomTabParamList, T>;

// Nested: main is inside Drawer (which is on Root Stack index)
export type MainScreenProps = CompositeScreenProps<
  NativeDrawerScreenProps<DrawerParamList, 'main'>,
  RootStackScreenProps<'index'>
>;

// Nested: tab screens are inside Bottom Tab → Drawer (main) → Root Stack (index)
export type DashboardScreenProps = CompositeScreenProps<
  NativeBottomTabScreenProps<BottomTabParamList, 'dashboard'>,
  MainScreenProps
>;

export type AnalyticsScreenProps = CompositeScreenProps<
  NativeBottomTabScreenProps<BottomTabParamList, 'analytics'>,
  MainScreenProps
>;

export type IndexScreenProps = RootStackScreenProps<'index'>;
export type GlobalScreen1Props = RootStackScreenProps<'global-screen-1'>;
export type GlobalScreen2Props = RootStackScreenProps<'global-screen-2'>;
export type GlobalScreen3Props = RootStackScreenProps<'global-screen-3'>;
export type GlobalScreen4Props = RootStackScreenProps<'global-screen-4'>;
