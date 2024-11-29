import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, Alert } from 'react-native';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { getDatabase, ref, get } from 'firebase/database';
import app from '../config/firebaseConfig';

const Login = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const auth = getAuth(app);

    const handleLogin = () => {
        signInWithEmailAndPassword(auth, email, password)
            .then(() => {
                const userId = auth.currentUser?.uid;
                if (userId) {
                    const db = getDatabase(app);
                    const userRef = ref(db, `users/${userId}`);
                    get(userRef).then((snapshot) => {
                        if (snapshot.exists()) {
                            navigation.navigate('GameLobby'); // Username déjà défini
                        } else {
                            navigation.navigate('SetUsername'); // Demander un username
                        }
                    });
                }
            })
            .catch((error) => {
                Alert.alert("Erreur", error.message);
            });
    };

    return (
        <View style={styles.container}>
            <Text>Se connecter</Text>
            <TextInput placeholder="Email" onChangeText={setEmail} style={styles.input} />
            <TextInput placeholder="Mot de passe" onChangeText={setPassword} secureTextEntry style={styles.input} />
            <Button title="Connexion" onPress={handleLogin} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    input: { width: '80%', padding: 10, marginBottom: 10, borderWidth: 1 },
});

export default Login;
