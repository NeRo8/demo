import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import DumbScreen from '../screens/DumbScreen';

import {
  RootStackParamList,
  DrawerParamList,
  BottomTabParamList,
} from './types';
import { CustomDrawer } from './widgets/CustomDrawer';
import { Text, TouchableOpacity, View, Button } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator<DrawerParamList>();
const BottomTab = createBottomTabNavigator<BottomTabParamList>();

const MainBottomTabNavigator = () => {
  const { top } = useSafeAreaInsets();
  return (
    <BottomTab.Navigator
      screenOptions={{
        header: props => (
          <View style={{ paddingTop: top }}>
            <Button
              title="Open Drawer"
              onPress={() => props.navigation.openDrawer()}
            />
          </View>
        ),
      }}
    >
      <BottomTab.Screen name="dashboard" component={DumbScreen} />
      <BottomTab.Screen name="analytics" component={DumbScreen} />
    </BottomTab.Navigator>
  );
};

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      screenOptions={{ headerShown: false }}
      drawerContent={props => <CustomDrawer {...props} />}
    >
      <Drawer.Screen name="main" component={MainBottomTabNavigator} />
    </Drawer.Navigator>
  );
};

export default function RootNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" component={DrawerNavigation} />
      <Stack.Screen
        name="global-screen-1"
        component={DumbScreen}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="global-screen-2"
        component={DumbScreen}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="global-screen-3"
        component={DumbScreen}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="global-screen-4"
        component={DumbScreen}
        options={{ headerShown: true }}
      />
    </Stack.Navigator>
  );
}
