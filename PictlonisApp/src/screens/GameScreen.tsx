import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList, NativeSyntheticEvent, NativeTouchEvent } from 'react-native';
import Svg, { Path, SvgProps, PathProps } from 'react-native-svg';
import io, { type Socket } from 'socket.io-client';

interface Message {
  id: string;
  user: string;
  text: string;
}

interface DrawingPath {
  path: string;
  color: string;
}

const socket: typeof Socket = io('http://localhost:3000'); // Remplacez par l'URL de votre serveur Socket.IO

const GameScreen: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [paths, setPaths] = useState<DrawingPath[]>([]);
  const [currentPath, setCurrentPath] = useState<string>('');
  const svgRef = useRef<null | any>(null);

  useEffect(() => {
    socket.on('message', (newMessage: Message) => {
      setMessages((prevMessages) => [...prevMessages, newMessage]);
    });

    socket.on('drawing', (newPath: DrawingPath) => {
      setPaths((prevPaths) => [...prevPaths, newPath]);
    });

    return () => {
      socket.off('message');
      socket.off('drawing');
    };
  }, []);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = { id: Date.now().toString(), user: 'You', text: message };
      socket.emit('message', newMessage);
      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setMessage('');
    }
  };

  const handleStartDrawing = () => {
    setCurrentPath('');
  };

  const handleDraw = (x: number, y: number) => {
    setCurrentPath((prevPath) => `${prevPath} ${x},${y}`);
  };

  const handleEndDrawing = () => {
    const newPath: DrawingPath = { path: currentPath, color: '#000' };
    socket.emit('drawing', newPath);
    setPaths((prevPaths) => [...prevPaths, newPath]);
    setCurrentPath('');
  };

  return (
    <View style={styles.container}>
      {/* Zone de dessin */}
      <View style={styles.container}>
      <View
        style={styles.canvasContainer}
        onTouchStart={handleStartDrawing}
        onTouchMove={(e: NativeSyntheticEvent<NativeTouchEvent>) => 
          handleDraw(e.nativeEvent.locationX, e.nativeEvent.locationY)
        }
        onTouchEnd={handleEndDrawing}
      >
        {/* Typage explicite avec SvgProps */}
        <Svg ref={svgRef} style={{ flex: 1 }} {...({} as SvgProps)}>
          {paths.map((drawing, index) => (
            <Path key={index} d={drawing.path} stroke={drawing.color} strokeWidth={2} fill="none" {...({} as PathProps)} />
          ))}
          {currentPath && <Path d={currentPath} stroke="#000" strokeWidth={2} fill="none" {...({} as PathProps)} />}
        </Svg>
      </View>
      {/* Reste de la zone de chat */}
    </View>

      {/* Zone de chat */}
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

const styles = StyleSheet.create({
  container: { flex: 1 },
  canvasContainer: { flex: 3, borderColor: 'black', borderWidth: 1 },
  chatContainer: { flex: 2, borderTopColor: 'gray', borderTopWidth: 1, padding: 10 },
  message: { marginVertical: 2 },
  username: { fontWeight: 'bold' },
  inputContainer: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, borderColor: 'gray', borderWidth: 1, paddingHorizontal: 10, marginRight: 10 },
});

export default GameScreen;
