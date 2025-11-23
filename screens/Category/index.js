import { Text, View, ScrollView } from 'react-native'
import style from './style'
import React from 'react'
import {CategoryList} from '../../components/category'

const CategoryStackScreen = () => {
    return (
        <ScrollView style={style.container}>
            <View>
                <CategoryList type='list' />
            </View>
        </ScrollView>
    )
}

export default CategoryStackScreen