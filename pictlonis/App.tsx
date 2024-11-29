import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomePage from './src/screens/HomePage';
import Login from './src/screens/Login';
import Register from './src/screens/Register';
import GameLobby from './src/screens/GameLobby';
import GameRoom from './src/screens/GameRoom';
import GamePlay from './src/screens/GamePlay';
import SetUsername from './src/screens/SetUsername';

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={HomePage} />
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="Register" component={Register} />
                <Stack.Screen name="GameLobby" component={GameLobby} />
                <Stack.Screen name="GameRoom" component={GameRoom} />
                <Stack.Screen name="GamePlay" component={GamePlay} />
                <Stack.Screen name="SetUsername" component={SetUsername} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
