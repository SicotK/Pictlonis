import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { getDatabase, ref, push, onValue } from 'firebase/database';
import { appFirebase } from '../config/firebaseConfig';
import { useRoute } from '@react-navigation/native';

const db = getDatabase(appFirebase);

interface DrawingPath {
  path: string;
  color: string;
}

interface Message {
  id: string;
  user: string;
  text: string;
}

const GameScreen: React.FC = () => {
  const [paths, setPaths] = useState<DrawingPath[]>([]);
  const [currentPath, setCurrentPath] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState<string>('');
  const svgRef = useRef<null | any>(null);
  
  const route = useRoute();
  const { username } = route.params as { username: string };

  useEffect(() => {
    const drawingsRef = ref(db, 'drawings');
    onValue(drawingsRef, (snapshot) => {
      const data = snapshot.val();
      const loadedPaths: DrawingPath[] = data ? Object.values(data) : [];
      setPaths(loadedPaths);
    });

    const messagesRef = ref(db, 'chat/messages');
    onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      const loadedMessages: Message[] = data ? Object.values(data) : [];
      setMessages(loadedMessages);
    });
  }, []);

  const handleSendMessage = async () => {
    if (message.trim()) {
      const newMessage: Message = { id: Date.now().toString(), user: username, text: message };
      await push(ref(db, 'chat/messages'), newMessage);
      setMessage('');
    }
  };

  const handleStartDrawing = () => {
    setCurrentPath('');
  };

  const handleDraw = (x: number, y: number) => {
    setCurrentPath((prevPath) => `${prevPath} ${x},${y}`);
  };

  const handleEndDrawing = async () => {
    if (!currentPath.trim()) return;

    try {
      const newPath: DrawingPath = { path: currentPath, color: '#000' };
      await push(ref(db, 'drawings'), newPath);
      setPaths((prevPaths) => [...prevPaths, newPath]);
      setCurrentPath('');
    } catch (error) {
      console.error("Erreur lors de l'ajout du dessin dans Firebase :", error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Zone de dessin en haut */}
      <View
        style={styles.drawingContainer}
        onTouchStart={handleStartDrawing}
        onTouchMove={(e) => handleDraw(e.nativeEvent.locationX, e.nativeEvent.locationY)}
        onTouchEnd={handleEndDrawing}
      >
        <Svg ref={svgRef} style={styles.svgStyle}>
          {paths.map((drawing, index) => (
            <Path key={index} d={drawing.path} stroke={drawing.color} strokeWidth={2} fill="none" />
          ))}
          {currentPath && <Path d={currentPath} stroke="#000" strokeWidth={2} fill="none" />}
        </Svg>
      </View>

      {/* Zone de chat en bas */}
      <View style={styles.chatContainer}>
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Text style={styles.message}>
              <Text style={styles.username}>{item.user}: </Text>
              {item.text}
            </Text>
          )}
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
          />
          <Button title="Send" onPress={handleSendMessage} />
        </View>
      </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  drawingContainer: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
  },
  svgStyle: {
    flex: 1,
  },
  chatContainer: {
    flex: 1,
    padding: 16,
  },
  message: {
    marginVertical: 4,
  },
  username: {
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
  },
});

export default GameScreen;
