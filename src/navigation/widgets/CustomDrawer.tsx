import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';

export const CustomDrawer = (props: DrawerContentComponentProps) => {
  const handlePress = (screen: string) => {
    props.navigation.navigate(screen);
    props.navigation.closeDrawer();
  };
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItem label="Dashboard" onPress={() => handlePress('main')} />
      <DrawerItem
        label="Profile"
        onPress={() => handlePress('global-screen-1')}
      />
      <DrawerItem label="Help" onPress={() => handlePress('global-screen-2')} />
    </DrawerContentScrollView>
  );
};
