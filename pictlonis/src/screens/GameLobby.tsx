import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { getDatabase, ref, push, set, get } from 'firebase/database';
import app from '../config/firebaseConfig';

const GameLobby = ({ navigation }: any) => {
    const [roomCode, setRoomCode] = useState('');
    const db = getDatabase(app);

    // Création d'une salle de jeu
    const createRoom = () => {
        // Générer un code de salle de 6 caractères
        const generateRoomCode = () => {
            const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
            let result = '';
            for (let i = 0; i < 6; i++) {
                result += characters.charAt(Math.floor(Math.random() * characters.length));
            }
            return result;
        };
    
        const roomCode = generateRoomCode();
    
        // Vérifier si le code existe déjà dans la base de données
        const roomRef = ref(db, `rooms/${roomCode}`);
        get(roomRef)
            .then((snapshot) => {
                if (snapshot.exists()) {
                    // Si le code existe déjà, générer un nouveau code
                    createRoom(); // Appel récursif
                } else {
                    // Créer la salle avec le code unique
                    set(roomRef, {
                        roomId: roomCode,
                        createdAt: Date.now(),
                        players: [],
                    })
                        .then(() => {
                            Alert.alert('Salle créée', `Votre code de salle est : ${roomCode}`);
                            navigation.navigate('GameRoom', { roomId: roomCode });
                        })
                        .catch((error) => {
                            Alert.alert('Erreur', error.message);
                        });
                }
            })
            .catch((error) => {
                Alert.alert('Erreur', error.message);
            });
    };

    //Fonction pour rejoindre une salle existante
    const joinRoom = () => {
        if (!roomCode.trim()) {
            //Verifie si un code de salle a bien été créé
            Alert.alert('Erreur', 'Veuillez entrer un code de salle.');
            return;
        }

        // Vérifier si le code existe déjà dans la base de données
        const roomRef = ref(db, `rooms/${roomCode}`);
        get(roomRef)
            .then((snapshot) => {
                if (snapshot.exists()) {
                    navigation.navigate('GameRoom', { roomId: roomCode });
                } else {
                    Alert.alert('Erreur', "La salle n'existe pas.");
                }
            })
            .catch((error) => {
                Alert.alert('Erreur', error.message);
            });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bienvenue dans le lobby</Text>
            <Button title="Créer une salle" onPress={createRoom} />
            <TextInput
                style={styles.input}
                placeholder="Entrer un code de salle"
                value={roomCode}
                onChangeText={setRoomCode}
            />
            <Button title="Rejoindre une salle" onPress={joinRoom} />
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
        width: '80%',
        padding: 10,
        marginVertical: 12,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
    },
});

export default GameLobby;
