import { StyleSheet } from 'react-native';
import { COLORS } from '../../../contains';

const style = StyleSheet.create({
    itemList:{
        backgroundColor: '#fff',
        marginBottom: 20
    },
    List: {
        flexDirection: 'row',
    },
    imageBoxList: {
        width: '40%'
    },
    imageBoxGrid: {
        width: '100%',
    },  
    image: {
        width: '100%',
        height: 120,
        resizeMode: 'cover'
    },
    textList: {
        width: '60%',
        padding: 20
    },
    textGrid:{
        padding: 10
    },
    title: {
        fontWeight: 'bold',
        fontSize: 17,
        color: COLORS.tab
    },
    timeBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        color: COLORS.icon,
        fontSize: 15
    },
    icon: {
        marginRight: 5,
        color: COLORS.icon
    },
    date: {
        fontSize: 15
    },
    itemGrid: {
        width: '47%',          // mỗi cột chiếm 48%
        marginBottom: 10,      // thêm khoảng cách giữa các hàng
        backgroundColor: '#fff',
        marginBottom: 20
    },
})

export default style;