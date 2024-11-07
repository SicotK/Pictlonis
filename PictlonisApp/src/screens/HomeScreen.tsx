import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Game: { username: string };
};

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [username, setUsername] = useState<string>('');

  const handleStartGame = () => {
    if (username.trim()) {
      navigation.navigate('Game', { username });
    }
  };

  return (
    <View style={styles.container}>
      <Text>Enter your name to start:</Text>
      <TextInput 
        style={styles.input}
        placeholder="Your Name"
        value={username}
        onChangeText={setUsername}
      />
      <Button
        title="Start Game"
        onPress={handleStartGame}
        disabled={!username}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  input: { 
    height: 40, 
    borderColor: 'gray', 
    borderWidth: 1, 
    marginTop: 20, 
    width: '80%', 
    paddingHorizontal: 10 
  },
});

export default HomeScreen;
