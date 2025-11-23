import React from "react";
import { Text, TouchableOpacity, View, Image } from "react-native"
import style from "./style";
import { COLORS } from "../../../contains";
import { Ionicons } from '@expo/vector-icons';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';

const CategoryItem = (props) => {
    const { type } = props;
    const img = require('../../../assets/images/image.png')
    const navigation = useNavigation();

    const goDetail = () => {    
        navigation.navigate('DetailStackScreen')
    }

    return (
        <View style={type=='list' ? style.itemList : style.itemGrid}>
            <TouchableOpacity style={ type=='list' ? style.List : style.Grid } onPress={goDetail}>
                <View style={ type=='list' ? style.imageBoxList : style.imageBoxGrid }>
                    <Image style={style.image} source={img} />
                </View>
                <View style={type=='list' ? style.textList : style.textGrid}>
                    <Text style={style.title}>Culpa id esse cillum qui aute anim magna </Text>
                    <View style={style.timeBox}>
                        <Ionicons style={style.icon} name={'time'} size={23} />
                        <Text style={style.date}>21/12/2021</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default CategoryItem