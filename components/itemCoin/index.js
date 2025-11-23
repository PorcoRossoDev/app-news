import style from './style';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../contains';
import { useNavigation } from '@react-navigation/native';

const ItemCoin = () => {
    const navigation = useNavigation();

    return (
        <View style={style.item}>
            <Text>BTC</Text>
            <Text>$52.00</Text>
            <Text>4.8%</Text>
        </View>
    )
}

export default ItemCoin