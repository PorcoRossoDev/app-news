import { Text, View, ScrollView, Image } from 'react-native'
import style from './style'
import React from 'react'

const DetailStackScreen = () => {
    const img = require('../../assets/images/image.png')
    return (
        <ScrollView style={style.container}>
            <Image source={img} style={style.image} />
            <View style={style.boxDetail}>
                <View style={style.contentBox}>
                    <Text>Detail Screen</Text>
                </View>
            </View>
        </ScrollView>
    )
}

export default DetailStackScreen