import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

type Props = {
    name: keyof typeof Ionicons.glyphMap;
};

export default function IconCircle({ name }: Props) {
    return (
        <View style={styles.container}>
            <Ionicons name={name} size={25} color="#526B78" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 2,
        borderColor: '#438DA5',
        justifyContent: 'center',
        alignItems: 'center',
    },
});