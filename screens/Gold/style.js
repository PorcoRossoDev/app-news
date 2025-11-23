import { StyleSheet } from 'react-native';
import { COLORS } from '../../contains';

const style = StyleSheet.create({
    container: {
        backgroundColor: COLORS.background,
        padding: 25,
        flex: 1
    },
    boxContent: {
        backgroundColor: '#fff',
        borderRadius: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
        backgroundColor: COLORS.tab,
        color: COLORS.white,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    listCoin: {
        backgroundColor: COLORS.white,
    }
})

export default style