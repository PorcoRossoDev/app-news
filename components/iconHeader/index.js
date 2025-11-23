import styles from './style';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../contains';
import { useNavigation } from '@react-navigation/native';

const IconHeader = () => {
    const navigation = useNavigation();

    const openDrawer = () => {
        navigation.openDrawer();
    }

    return (
        <TouchableOpacity onPress={openDrawer}>
            <Ionicons name={'menu-outline'} size={33} style={styles.icon} color={COLORS.icon} />
        </TouchableOpacity>
    )
}

export default IconHeader