import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../contains';
import { IconHeader } from '../components';
import GoldScreen from './GoldNavigation';
import CoinScreen from './CoinNavigation';
import HomeScreen from './HomeNavigation';
import { HomeStackScreen } from '../screens';


const Tab = createBottomTabNavigator();

const MyTabs = () => {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size, focused }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Gold') {
              iconName = focused ? 'diamond' :'diamond-outline';
            } else if (route.name === 'Coin') {
              iconName = focused ? 'bar-chart' :'bar-chart-outline';
            }

            return <Ionicons name={iconName} size={25} color={color} />;
          },
          tabBarActiveTintColor: COLORS.white,
          tabBarInactiveTintColor: COLORS.white,
          tabBarLabelStyle: {
            fontSize: 14,
            marginTop: 5,
          },
          tabBarStyle: {
            backgroundColor: COLORS.tab,
            paddingTop: 5
          },
          headerStyle: {
            backgroundColor: COLORS.tab,
          },
          headerTintColor: COLORS.white,

        })}>
      <Tab.Screen name="Home" component={HomeScreen} options={
        {headerTitle: 'Trang chủ', headerLeft: () => <IconHeader name='menu' size={30} style={{marginLeft: 10}}/>
        }
        }/>
      <Tab.Screen name="Gold" component={GoldScreen} options={
        {headerTitle: 'Giá vàng', headerLeft: () => <IconHeader name='menu' size={30} style={{marginLeft: 10}}/>
        }
        } />
      <Tab.Screen name="Coin" component={CoinScreen} options={
        {headerTitle: 'Giá coin', headerLeft: () => <IconHeader name='menu' size={30} style={{marginLeft: 10}}/>
        }
        } />
    </Tab.Navigator>
  );
}

export default MyTabs