import { Text, View } from 'react-native'
import React from 'react'
import style from './style'
import ItemCoin from '../../components/itemCoin'

const CoinStackScreen = () => {
    return (
        <View style={style.container}>
            <View style={style.boxContent}>
                <View style={style.header}>
                    <Text style={style.title}>Coin</Text>
                    <Text style={style.title}>Price (USD)</Text>
                    <Text style={style.title}>Change (24)</Text>
                </View>
            </View>
            <View style={style.listCoin}>
                <ItemCoin />
                <ItemCoin />
                <ItemCoin />
            </View>
        </View>
    )
}

export default CoinStackScreen