import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    FlatList,
    TextInput,
    Button,
    TouchableOpacity,
    GestureResponderEvent,
} from 'react-native';
import { Path, Svg } from 'react-native-svg';
import { getAuth } from 'firebase/auth';
import { getDatabase, ref, push, onValue } from 'firebase/database';
import app from '../config/firebaseConfig';

const { height, width } = Dimensions.get('window');

const GamePlay = ({ route }: any) => {
    const { roomId } = route.params;
    const db = getDatabase(app);
    const auth = getAuth(app);

    // États pour le chat
    const [messages, setMessages] = useState<any[]>([]);
    const [message, setMessage] = useState('');
    const [username, setUsername] = useState('');

    // États pour la zone de dessin
    const [currentPath, setCurrentPath] = useState<string[]>([]);
    const [paths, setPaths] = useState<{ path: string; color: string }[]>([]);
    const [currentColor, setCurrentColor] = useState<string>('black');


    useEffect(() => {
        const userId = auth.currentUser?.uid; //Recupère l'id du user actuel 

        // Récupérer le username
        if (userId) {
            const userRef = ref(db, `users/${userId}`);
            onValue(userRef, (snapshot) => {
                if (snapshot.exists()) {
                    setUsername(snapshot.val().username);
                }
            });
        }

        // Écouter les messages en temps réel
        const chatRef = ref(db, `rooms/${roomId}/chat`);
        const unsubscribeChat = onValue(chatRef, (snapshot) => {
            if (snapshot.exists()) {
                setMessages(Object.values(snapshot.val()));
            }
        });

        return () => {
            unsubscribeChat(); 
        };
    }, [db, roomId]);
*

    const sendMessage = () => {
        if (message.trim() === '') return;

        const newMessageRef = ref(db, `rooms/${roomId}/chat`);
        push(newMessageRef, {
            id: `msg_${Date.now()}`,
            user: username,
            text: message,
        }).then(() => setMessage(''));
    };

    // Gestion des gestes pour dessiner
    const onTouchStart = (event: GestureResponderEvent) => {
        const { locationX, locationY } = event.nativeEvent;
        const newPoint = `M${locationX.toFixed(0)},${locationY.toFixed(0)} `;
        setCurrentPath([newPoint]);
    };

    
    const onTouchMove = (event: GestureResponderEvent) => {
        const { locationX, locationY } = event.nativeEvent;
        const newPoint = `L${locationX.toFixed(0)},${locationY.toFixed(0)} `;
        setCurrentPath((prevPath) => [...prevPath, newPoint]);
    };

    const onTouchEnd = () => {
        setPaths((prevPaths) => [
            ...prevPaths,
            { path: currentPath.join(''), color: currentColor },
        ]);
        setCurrentPath([]);
    };

    const clearCanvas = () => {
        setPaths([]);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Salle : {roomId}</Text>

            {/* Zone de dessin */}
            <View
                style={styles.svgContainer}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                <Svg height={height * 0.6} width={width}>
                    {currentPath.length > 0 && (
                        <Path
                            d={currentPath.join('')}
                            stroke={currentColor}
                            fill="transparent"
                            strokeWidth={2}
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />
                    )}
                    {paths.map((pathObj, index) => (
                        <Path
                            key={`path-${index}`}
                            d={pathObj.path}
                            stroke={pathObj.color}
                            fill="transparent"
                            strokeWidth={2}
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />
                    ))}
                </Svg>
            </View>

            {/* Boutons pour gérer la couleur et effacer */}
            <View style={styles.colorSelectorContainer}>
                {['red', 'green', 'yellow', 'purple', 'orange', 'blue', 'black'].map(
                    (color) => (
                        <TouchableOpacity
                            key={color}
                            style={[styles.colorButton, { backgroundColor: color }]}
                            onPress={() => setCurrentColor(color)}
                        />
                    )
                )}
                <Button title="Effacer" onPress={clearCanvas} color="#FF6347" />
            </View>

            {/* Zone de chat */}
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
    svgContainer: {
        height: height * 0.5,
        width,
        borderColor: 'black',
        backgroundColor: 'white',
        borderWidth: 1,
        marginBottom: 10,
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
    colorSelectorContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    colorButton: {
        width: 30,
        height: 30,
        borderRadius: 15,
        marginHorizontal: 5,
    },
});

export default GamePlay;
