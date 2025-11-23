import { StyleSheet } from 'react-native';
import { COLORS } from '../../contains';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.tab,
    },
    header: {
        flex: 0.2,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
    },
    name: {
        color: COLORS.white,
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 15,
    },
    menu: {
        flex: 0.75,
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20,
        overflow: 'hidden',
        backgroundColor: COLORS.white,
        justifyContent: 'top',
    },
    footer: {
        flex: 0.05,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.tab,
    },
    drawScroll: {
        marginTop: 0,
        backgroundColor: 'red',
    },
    textFooter: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    list: {
        marginTop: 0,
        paddingTop: 0,
    }
})

export default styles