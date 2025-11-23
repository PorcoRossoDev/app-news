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
        marginTop: 20,
        flexDirection: 'row', // xếp ngang
        flexWrap: 'wrap',     // cho phép xuống dòng
        justifyContent: 'space-between',
        width: '100%',
    },
})

export default style