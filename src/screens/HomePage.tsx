import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const HomePage = ({ navigation }: any) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bienvenue sur Pictionary</Text>
            <Button title="Se connecter" onPress={() => navigation.navigate('Login')} />
            <Button title="S'inscrire" onPress={() => navigation.navigate('Register')} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24, marginBottom: 20 },
});

export default HomePage;
