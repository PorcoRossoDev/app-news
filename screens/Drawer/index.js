import style from './style';
import React, { useState } from 'react';
import { View, Text, Image } from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useNavigationState } from '@react-navigation/native';
import { COLORS } from '../../contains';

const DrawerScreen = (props) => {
  const Logo = require('../../assets/images/Ellipse 1.png');
  const navigation = useNavigation();
  const [active, setActive] = useState('Home');
  console.log(navigation)

  return (
    <View style={style.container}>
      <View style={style.header}>
        <View style={style.contentHeader}>
          <Image source={Logo} style={style.logo} />
          <Text style={style.name}>Binh TX</Text>
        </View>
      </View>
      <View style={style.menu}>
        <DrawerContentScrollView
          {...props}
          contentContainerStyle={{
            paddingTop: 30,   // 👈 khoảng cách từ trên xuống
            paddingHorizontal: 10, // nếu muốn thêm 2 bên
          }}
        >
          <DrawerItem
            label="Trang chủ"
            focused={active === 'Home' ? true : false}
            activeTintColor={COLORS.tab}
            icon={({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            )}
            onPress={() => navigation.navigate('MyTabs', { screen: 'Home' })}
          />
          <DrawerItem
            label="Giá vàng"
            focused={active === 'Gold' ? true : false}
            activeTintColor={COLORS.tab}
            icon={({ color, size }) => (
              <Ionicons name="bar-chart-outline" size={size} color={color} />
            )}
            onPress={() => navigation.navigate('MyTabs', { screen: 'Gold' })}
          />
          <DrawerItem
            label="Giá coin"
            focused={active === 'Coin' ? true : false}
            activeTintColor={COLORS.tab}
            icon={({ color, size }) => (
              <Ionicons name="logo-bitcoin" size={size} color={color} />
            )}
            onPress={() => navigation.navigate('MyTabs', { screen: 'Coin' })}
          />
        </DrawerContentScrollView>
      </View>
      <View style={style.footer}>
        <Text style={style.textFooter}>Version 1.0.0</Text>
      </View>
    </View>
  )
}

export default DrawerScreen