import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import AppLoading from 'expo-app-loading';
import { useFonts, FredokaOne_400Regular } from '@expo-google-fonts/fredoka-one';

export default function WelcomeScreen({ navigation }) {
  // Carrega a fonte
  const [fontsLoaded] = useFonts({
    FredokaOne_400Regular,
  });

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  return (
    <View style={styles.view}>
      <Text style={styles.title}>Escolha uma playlist</Text>

      <View style={styles.cardsContainer}>
        {/* Card da Nina */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Home', { dono: 'Nina' })}
        >
          <Image source={require('../../img/Nina.jpg')} style={styles.image} />
          <Text style={styles.cardText}>Playlist Nina</Text>
        </TouchableOpacity>

        {/* Card da Lice */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Home', { dono: 'Lice' })}
        >
          <Image source={require('../../img/Lice.jpg')} style={styles.image} />
          <Text style={styles.cardText}>Playlist Lice</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#7E8C54',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: 'FredokaOne_400Regular',
    marginBottom: 30,
    color: '#765c2c',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
  },
  card: {
    width: 400,
    height: 250,
    backgroundColor:  '#5D6532',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    // sombra 
    shadowColor: '#ffcd7c',           // cor da sombra 
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 25,                    // sombra forte
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 18,
    fontFamily: 'FredokaOne_400Regular',
    textAlign: 'center',
    color: '#ffcd7c',
  },
});
