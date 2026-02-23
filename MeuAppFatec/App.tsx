import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';

// Importa as telas da pasta screens
import Cinco from './screens/Cinco';
import Dez from './screens/Dez';
import Dois from './screens/Dois';
import Home from './screens/Home';
import Seis from './screens/Seis';
import Tres from './screens/Tres';
import Um from './screens/Um';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen name="Um" component={Um} />
        <Stack.Screen name="Dois" component={Dois} />
        <Stack.Screen name="Tres" component={Tres} />
        <Stack.Screen name="Cinco" component={Cinco} />
        <Stack.Screen name="Seis" component={Seis} />
        <Stack.Screen name="Dez" component={Dez} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}