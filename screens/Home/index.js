import { Text, View, ScrollView } from 'react-native'
import style from './style'
import React from 'react'
import {CategoryList, CategoryGrid} from '../../components/category'

const HomeStackScreen = () => {
    return (
        <ScrollView style={style.container}>
            <View>
                <CategoryList />
                <CategoryGrid />
            </View>
        </ScrollView>
    )
}

export default HomeStackScreen