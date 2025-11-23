import { StyleSheet } from 'react-native';
import { COLORS } from '../../contains';

const style = StyleSheet.create({
    container: {
        backgroundColor: COLORS.background
    },
    boxDetail: {
        padding: 25,
        flex: 1,
    },
    image: {
        width: '100%',
        height: 200,
    },
    contentBox: {
        backgroundColor: COLORS.white,
        padding: 20,
        borderRadius: 10,
    }
})

export default style