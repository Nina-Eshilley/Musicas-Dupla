import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { musicas } from '../../dados/bd';
import Card from '../../components/card';

export default function HomeScreen({ route, navigation }) {
  const { dono } = route.params;
  const musicasFiltradas = musicas.filter(m => m.dono === dono);

  return (
    <View style={styles.view}>
      <Text style={styles.title}>Playlist da {dono}</Text>

      <FlatList
        data={musicasFiltradas}
        keyExtractor={item => item.codigo}
        renderItem={({ item }) => (
          <Card
            nome={item.nome}
            artista={item.artista}
            album={item.album}
            lancamento={item.lancamento}
            imagem={item.imagem}
            codigo={item.codigo}
            onPress={() => navigation.navigate('Details', { musica: item })}
          />
        )}
      />
    </View>
  );
}



const styles = StyleSheet.create({
  view: {
    flex: 1,
    backgroundColor: '#7E8C54',
    padding: 50,
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    fontFamily: 'FredokaOne_400Regular', // fonte 
    marginBottom: 30,
    color: '#ffcd7c',
    textAlign: 'center'
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 18,
    fontFamily: 'FredokaOne_400Regular', // aplica a fonte também no texto dos cards
    textAlign: 'center',
    color: '#fef5e6',
  },
});
