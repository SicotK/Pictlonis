import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import app from '../config/firebaseConfig';

const Register = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const auth = getAuth(app);

    const handleRegister = () => {
        if (password !== confirmPassword) {
            Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.');
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then(() => {
                Alert.alert('Succès', 'Compte créé avec succès ! Vous pouvez maintenant vous connecter.');
                navigation.navigate('Login'); // Rediriger vers la page de connexion
            })
            .catch((error) => {
                const errorMessage = error.message || 'Une erreur est survenue.';
                Alert.alert('Erreur', errorMessage);
            });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Créer un compte</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                onChangeText={(text) => setEmail(text)}
            />
            <TextInput
                style={styles.input}
                placeholder="Mot de passe"
                secureTextEntry
                onChangeText={(text) => setPassword(text)}
            />
            <TextInput
                style={styles.input}
                placeholder="Confirmez le mot de passe"
                secureTextEntry
                onChangeText={(text) => setConfirmPassword(text)}
            />
            <Button title="S'inscrire" onPress={handleRegister} />
            <Text style={styles.redirectText}>
                Déjà un compte ?{' '}
                <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
                    Connectez-vous
                </Text>
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 24,
    },
    input: {
        width: '100%',
        padding: 10,
        marginVertical: 8,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
    },
    redirectText: {
        marginTop: 16,
        fontSize: 14,
    },
    link: {
        color: '#007BFF',
        fontWeight: 'bold',
    },
});

export default Register;
