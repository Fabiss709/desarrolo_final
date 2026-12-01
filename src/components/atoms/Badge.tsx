import { StyleSheet, Text, View } from 'react-native';

type Props = {
    number: number;
};

export default function Badge({ number }: Props) {
    return (
        <View style={styles.badge}>
            <Text style={styles.text}>{number}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        backgroundColor: '#E94343',
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
});