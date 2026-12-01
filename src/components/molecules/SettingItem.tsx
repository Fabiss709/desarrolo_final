import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type IconName = keyof typeof Ionicons.glyphMap;

type Props = {
    title: string;
    leftIcon?: IconName;
    rightIcon?: IconName;
    onPress?: () => void;
};

export default function SettingItem({
    title,
    leftIcon = 'person-circle-outline',
    rightIcon = 'create-outline',
    onPress,
}: Props) {
    return (
        <Pressable
            style={({ pressed }) => [styles.container, pressed && styles.pressed]}
            onPress={onPress}
        >
            <View style={styles.left}>
                <Ionicons name={leftIcon} size={26} color="#2F3A4B" />
                <Text style={styles.title}>{title}</Text>
            </View>

            <Ionicons name={rightIcon} size={22} color="#2F3A4B" />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingVertical: 22,
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    pressed: {
        opacity: 0.7,
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    title: {
        fontSize: 18,
        color: '#2F3A4B',
    },
});