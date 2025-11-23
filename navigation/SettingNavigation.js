import { Text, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { SettingStackScreen } from '../screens';
import IconHeader from '../components/iconHeader';
import { COLORS } from '../contains';

const SettingStack = createStackNavigator();

const SettingScreen = (props) => {
    return (
        <SettingStack.Navigator screenOptions={
            {
                headerShown: true,
            }}>
            <SettingStack.Screen name="SettingStackScreen" component={SettingStackScreen} options={
                {
                    headerTitle: 'Setting', 
                    headerLeft: () => <IconHeader name='menu' size={30} style={{marginLeft: 10}}/>,
                    headerStyle: {
                        backgroundColor: COLORS.tab,
                    },
                    headerTintColor: COLORS.white,
                }}/>
        </SettingStack.Navigator>
    )
}

export default SettingScreen;