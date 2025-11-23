import { Text, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { CoinStackScreen } from '../screens';

const CoinStack = createStackNavigator();

import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';

const CoinScreen = () => {
    return (
        <CoinStack.Navigator screenOptions={{headerShown: false}}>
            <CoinStack.Screen name="CoinStackScreen" component={CoinStackScreen}/>
        </CoinStack.Navigator>
    )
}
 
export default CoinScreen;