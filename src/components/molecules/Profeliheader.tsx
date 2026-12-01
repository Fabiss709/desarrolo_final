import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import Badge from '../atoms/Badge';

export default function ProfileHeader() {
    return (
        <View style={styles.container}>
            <View style={styles.avatar}>
                <Ionicons name="person" size={38} color="#526B78" />
            </View>

            <View style={styles.info}>
                <Text style={styles.name}>Sadek Hossen</Text>
                <Text style={styles.email}>saderkarding@gmail.com</Text>
            </View>

            <View style={styles.notification}>
                <Ionicons name="notifications" size={25} color="#526B78" />
                <View style={styles.badge}>
                    <Badge number={3} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#3f0101',
        borderRadius: 15,
        padding: 12,
        marginBottom: 25,
    },
    avatar: {
        width: 65,
        height: 65,
        borderRadius: 40,
        borderWidth: 2,
        borderColor: '#440202',
        justifyContent: 'center',
        alignItems: 'center',
    },
    info: {
        flex: 1,
        marginLeft: 12,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#526B78',
    },
    email: {
        fontSize: 14,
        color: '#526B78',
    },
    notification: {
        position: 'relative',
        padding: 8,
    },
    badge: {
        position: 'absolute',
        top: 0,
        right: 0,
    },
});