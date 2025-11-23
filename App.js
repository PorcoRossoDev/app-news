import MyTabs from './navigation'
import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { Drawer } from 'react-native-drawer-layout';
import { useNavigation } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Button } from '@react-navigation/elements';
import { NavigationContainer } from '@react-navigation/native';
import { DrawerScreen } from './screens';
import SettingScreen from './navigation/SettingNavigation'
import { COLORS } from './contains';
import { Ionicons } from '@expo/vector-icons';

export default function App(props) {
  const Drawer = createDrawerNavigator();
  return (
    <NavigationContainer>
      <Drawer.Navigator 
        screenOptions={{
          headerShown: false,
          drawerItemStyle: {
            drawerActiveTintColor: 'white',
            drawerActiveBackgroundColor: '#003CB3',
            borderRadius: 10,   // 👈 bo góc item
            marginVertical: 5,  // 👈 khoảng cách giữa các item
          },
        }} 
        drawerContent={(props) => <DrawerScreen {...props} />}
        >
        <Drawer.Screen 
          name="MyTabs" 
          component={MyTabs} 
          options={{
            drawerLabel: 'Trang chủ',
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
          />
        <Drawer.Screen name="SettingScreen" component={SettingScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
