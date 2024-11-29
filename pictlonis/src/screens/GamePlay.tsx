import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, PanResponder, FlatList, TextInput, Button, Alert } from 'react-native';
import { getAuth } from 'firebase/auth';
import { getDatabase, ref, push, onValue } from 'firebase/database';
import app from '../config/firebaseConfig';

const GamePlay = ({ route }: any) => {
    const { roomId } = route.params;
    const db = getDatabase(app);
    const auth = getAuth(app);

    // État pour le dessin
    const [path, setPath] = useState<any[]>([]);
    const [isDrawing, setIsDrawing] = useState(false);

    // État pour le chat
    const [messages, setMessages] = useState<any[]>([]);
    const [message, setMessage] = useState('');
    const [username, setUsername] = useState('');

    useEffect(() => {
        const userId = auth.currentUser?.uid;

        // Récupérer le username
        if (userId) {
            const userRef = ref(db, `users/${userId}`);
            onValue(userRef, (snapshot) => {
                if (snapshot.exists()) {
                    setUsername(snapshot.val().username);
                }
            });
        }

        // Écouter les dessins en temps réel
        const drawingRef = ref(db, `rooms/${roomId}/drawing`);
        const unsubscribeDrawing = onValue(drawingRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                // Convertir en tableau si nécessaire
                const drawingData = Array.isArray(data) ? data : Object.values(data);
                setPath(drawingData);
            } else {
                setPath([]); // Réinitialiser si aucune donnée
            }
        });

        // Écouter les messages en temps réel
        const chatRef = ref(db, `rooms/${roomId}/chat`);
        const unsubscribeChat = onValue(chatRef, (snapshot) => {
            if (snapshot.exists()) {
                setMessages(Object.values(snapshot.val()));
            }
        });

        return () => {
            unsubscribeDrawing();
            unsubscribeChat();
        };
    }, [db, roomId]);

    const addDrawingAction = (action: string, x?: number, y?: number) => {
        if (action === 'end') {
            // Action 'end' ne nécessite pas x et y
            const drawingRef = ref(db, `rooms/${roomId}/drawing`);
            push(drawingRef, { action });
            return;
        }
    
        if (x === undefined || y === undefined) {
            console.error('Invalid drawing coordinates:', { x, y });
            return;
        }
    
        const drawingRef = ref(db, `rooms/${roomId}/drawing`);
        push(drawingRef, { action, x, y });
    };

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: (e) => {
            const { locationX, locationY } = e.nativeEvent;
    
            if (locationX !== undefined && locationY !== undefined) {
                addDrawingAction('start', locationX, locationY);
            } else {
                console.error('Invalid touch coordinates on start:', { locationX, locationY });
            }
        },
        onPanResponderMove: (e) => {
            const { locationX, locationY } = e.nativeEvent;
    
            if (locationX !== undefined && locationY !== undefined) {
                addDrawingAction('move', locationX, locationY);
            } else {
                console.error('Invalid touch coordinates on move:', { locationX, locationY });
            }
        },
        onPanResponderRelease: () => {
            addDrawingAction('end');
        },
    });

    const sendMessage = () => {
        if (message.trim() === '') return;

        const newMessageRef = ref(db, `rooms/${roomId}/chat`);
        push(newMessageRef, {
            id: `msg_${Date.now()}`,
            user: username, // Utiliser le username
            text: message,
        }).then(() => setMessage(''));
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Salle : {roomId}</Text>

            {/* Zone de dessin */}
            <View style={styles.canvas} {...panResponder.panHandlers}>
            {Array.isArray(path) &&
                path.map((p, index) =>
                    p.action === 'move' && p.x && p.y ? (
                        <View
                            key={index}
                            style={{
                                position: 'absolute',
                                left: p.x,
                                top: p.y,
                                width: 4,
                                height: 4,
                                backgroundColor: 'black',
                                borderRadius: 2,
                            }}
                        />
                    ) : null
                )}
            </View>

            {/* Chat */}
            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Text>
                        <Text style={{ fontWeight: 'bold' }}>{item.user}:</Text> {item.text}
                    </Text>
                )}
                style={styles.chat}
            />
            <TextInput
                style={styles.input}
                value={message}
                onChangeText={setMessage}
                placeholder="Entrez un message"
            />
            <Button title="Envoyer" onPress={sendMessage} />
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
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    canvas: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        position: 'relative',
        marginBottom: 16,
    },
    chat: {
        flex: 1,
        marginBottom: 8,
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        paddingHorizontal: 8,
        marginVertical: 8,
    },
});

export default GamePlay;
