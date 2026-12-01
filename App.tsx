import { StyleSheet, View } from 'react-native';

import ProfileHeader from '@/components/molecules/ProfileHeader';
import SettingItem from '@/components/molecules/SettingItem';

export default function App() {
    return (
        <View style={styles.container}>
            <ProfileHeader />

            <SettingItem
                title="Account setting"
                onPress={() => console.log('Editar cuenta')}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        paddingTop: 50,
        paddingHorizontal: 16,
    },
});