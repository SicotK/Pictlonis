import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { getAuth } from 'firebase/auth';
import { getDatabase, ref, set } from 'firebase/database';
import app from '../config/firebaseConfig';

const SetUsername = ({ navigation }: any) => {
    const [username, setUsername] = useState('');
    const auth = getAuth(app);
    const db = getDatabase(app);

    const handleSetUsername = () => {
        const user = auth.currentUser;
        if (!user) {
            Alert.alert("Erreur", "Aucun utilisateur connecté.");
            return;
        }

        const userId = user.uid;

        // Enregistrer le username dans Firebase
        set(ref(db, `users/${userId}`), { username })
            .then(() => {
                Alert.alert("Succès", "Votre username a été défini !");
                navigation.navigate('GameLobby'); // Rediriger vers le lobby
            })
            .catch((error) => {
                Alert.alert("Erreur", error.message);
            });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Choisissez un Username</Text>
            <TextInput
                style={styles.input}
                placeholder="Entrez votre username"
                value={username}
                onChangeText={setUsername}
            />
            <Button title="Valider" onPress={handleSetUsername} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    input: {
        width: '80%',
        padding: 10,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
    },
});

export default SetUsername;
