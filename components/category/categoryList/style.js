import { StyleSheet } from 'react-native';
import { COLORS } from '../../../contains';

const style = StyleSheet.create({
    categoryBoxTitle:{
        borderBottomWidth: 4,
        borderBottomColor: COLORS.tab,
    },
    categroryTitle: {
        backgroundColor: COLORS.tab,
        alignSelf: 'flex-start',
        color: COLORS.white,
        paddingInline: 25,
        paddingVertical: 10,
        fontWeight: 'bold',
        fontSize: 18,
    },
    listItem: {
        marginTop: 20
    }
})

export default style