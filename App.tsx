import { StyleSheet, View } from "react-native";

import ProfileHeader from "@/components/molecules/Profeliheader";

export default function App() {
    return (
        <View style={styles.container}>
            <ProfileHeader />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingTop: 50,

    },
}); 