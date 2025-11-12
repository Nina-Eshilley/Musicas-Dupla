import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './screens/inicio';
import HomeScreen from './screens/home';
import DetailsScreen from './screens/details';

const Stack = createNativeStackNavigator();

export default function Navegacao() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        contentStyle: { backgroundColor: '#7E8C54' }, // fundo das telas
        headerStyle: {
          backgroundColor: '#5D6532', // mesma cor do fundo
          shadowColor: '#000',        // cor da sombra
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 4,               // sombra 
          borderBottomWidth: 1,       // borda sutil 
          borderBottomColor: '#ffcd7c', 
        },
        headerTitleStyle: {
          fontFamily: 'FredokaOne_400Regular',
          fontSize: 20,
          color: '#ffcd7c', // mesma cor dos textos
        },
        headerTintColor: '#ffcd7c', // cor dos ícones 
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ title: 'Escolha uma playlist' }}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Playlist' }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Detalhes da Música' }}
      />
    </Stack.Navigator>
  );
}
