import { Text, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { GoldStackScreen } from '../screens';

const GoldStack = createStackNavigator();

import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';

const GoldScreen = () => {
    return (
        <GoldStack.Navigator screenOptions={{headerShown: false}}>
            <GoldStack.Screen name="GoldStackScreen" component={GoldStackScreen}/>
        </GoldStack.Navigator>
    )
}
 
export default GoldScreen;