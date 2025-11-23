import { Text, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { DetailStackScreen, HomeStackScreen, CategoryStackScreen } from '../screens';

const HomeStack = createStackNavigator();

import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';

const HomeScreen = () => {
    return (
        <HomeStack.Navigator screenOptions={{headerShown: false}}>
            <HomeStack.Screen name="HomeStackScreen" component={HomeStackScreen}/>
            <HomeStack.Screen name="CategoryStackScreen" component={CategoryStackScreen}/>
            <HomeStack.Screen name="DetailStackScreen" component={DetailStackScreen} />
        </HomeStack.Navigator>
    )
}
 
export default HomeScreen;