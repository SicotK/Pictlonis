import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList, Alert } from 'react-native';
import { getAuth } from 'firebase/auth';
import { getDatabase, ref, onValue, set, remove, update } from 'firebase/database';
import app from '../config/firebaseConfig';

interface Player {
    id: string;
    name: string;
}

const GameRoom = ({ route, navigation }: any) => {
    const { roomId } = route.params;
    const db = getDatabase(app);
    const auth = getAuth(app);

    const [players, setPlayers] = useState<Player[]>([]);
    const [username, setUsername] = useState('');
    const [playerId, setPlayerId] = useState('');
    const [isOwner, setIsOwner] = useState(false);

    useEffect(() => {
        const userId = auth.currentUser?.uid;

        if (!userId) {
            Alert.alert("Erreur", "Vous devez être connecté pour rejoindre une salle.");
            navigation.navigate('Login'); // Redirection si non connecté
            return;
        }

        // Récupérer le username de l'utilisateur
        const userRef = ref(db, `users/${userId}`);
        const unsubscribeUser = onValue(userRef, (snapshot) => {
            if (snapshot.exists()) {
                const userUsername = snapshot.val().username;
                setUsername(userUsername);

                // Ajouter l'utilisateur à la salle une fois le username récupéré
                const roomRef = ref(db, `rooms/${roomId}`);
                const roomPlayersRef = ref(db, `rooms/${roomId}/players`);
                const newPlayerId = `player_${userId}`;
                setPlayerId(newPlayerId);

                const newPlayer = {
                    id: newPlayerId,
                    name: userUsername,
                };

                // Ajouter ou mettre à jour le joueur
                const playerRef = ref(db, `rooms/${roomId}/players/${newPlayerId}`);
                set(playerRef, newPlayer);

                // Définir l'owner si non défini
                onValue(roomRef, (roomSnapshot) => {
                    if (roomSnapshot.exists() && !roomSnapshot.val().owner) {
                        update(roomRef, { owner: newPlayerId });
                    }
                    // Vérifier si l'utilisateur est l'owner
                    if (roomSnapshot.val()?.owner === newPlayerId) {
                        setIsOwner(true);
                    }
                });

                // Supprimer la salle s'il n'y a plus de joueurs
                const unsubscribeRoom = onValue(roomPlayersRef, (snapshot) => {
                    const playersData = snapshot.val();
                    if (!playersData) {
                        // Si aucun joueur n'est dans la salle, la supprimer
                        remove(ref(db, `rooms/${roomId}`));
                    }
                });

                const unsubscribeGame = onValue(roomRef, (snapshot) => {
                    if (snapshot.exists() && snapshot.val().gameStarted) {
                        navigation.navigate('GamePlay', { roomId });
                    }
                });

                // Nettoyer lors de la déconnexion
                return () => {
                    unsubscribeRoom();
                    unsubscribeUser();
                    unsubscribeGame();
                    if (playerId) {
                        remove(ref(db, `rooms/${roomId}/players/${playerId}`)); // Supprimer le joueur
                    }
                };
            }
        });

        // Écouter les joueurs connectés
        const roomRef = ref(db, `rooms/${roomId}/players`);
        const unsubscribePlayers = onValue(roomRef, (snapshot) => {
            const playersData = snapshot.val();
            if (playersData) {
                const playersList = Object.values(playersData) as Player[];
                setPlayers(playersList);
            }
        });

        return () => {
            unsubscribeUser();
            unsubscribePlayers();
        };
    }, [auth, db, roomId, navigation, playerId]);

    const startGame = () => {
        if (!isOwner) {
            Alert.alert("Erreur", "Seul le propriétaire peut lancer la partie.");
            return;
        }
    
        const roomRef = ref(db, `rooms/${roomId}`);
        update(roomRef, { gameStarted: true }).then(() => {
            Alert.alert("Partie lancée", "La partie commence !");
        });
    };
    

    const leaveRoom = () => {
        if (!playerId) return;

        const playerRef = ref(db, `rooms/${roomId}/players/${playerId}`);
        remove(playerRef)
            .then(() => {
                Alert.alert('Déconnexion', "Vous avez quitté la salle.");
                navigation.navigate('GameLobby');
            })
            .catch((error) => {
                Alert.alert('Erreur', error.message);
            });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Salle : {roomId}</Text>
            <Text style={styles.subtitle}>Joueurs connectés :</Text>
            <FlatList
                data={players}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <Text>{item.name || 'Inconnu'}</Text>}
            />
            {isOwner && <Button title="Lancer la partie" onPress={startGame} color="green" />}
            <Button title="Quitter la salle" onPress={leaveRoom} color="red" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 18,
        marginBottom: 8,
    },
});

export default GameRoom;
