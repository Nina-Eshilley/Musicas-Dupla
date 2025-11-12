import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

// Pega a largura da tela
const screenWidth = Dimensions.get('window').width;



export default function Card({ nome, artista, album, lancamento, imagem, codigo, onPress }) {
  return (
    <TouchableOpacity style={styles.cardContainer} onPress={onPress} >
      <Image source={imagem} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.name}>{nome}</Text>
        <Text style={styles.artista}>Artista: {artista}</Text>
        <Text style={styles.album}>Álbum: {album}</Text>
        <Text style={styles.lancamento}>Lançamento: {lancamento}</Text>
        <Text style={styles.codigo}>Código: {codigo}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: { 
    flexDirection: 'row', 
    marginBottom: 15, 
    backgroundColor: '#5D6532', 
    borderRadius: 15, 
    padding: 20, 
    width: screenWidth * 0.8,
    alignItems: 'center',

    // sombra rosada 
    shadowColor: '#ffcd7c',   
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,         // intensidade da sombra
    shadowRadius: 3,           // espalhamento
    elevation: 15,       
  },
  image: { 
    width: 80, 
    height: 80, 
    borderRadius: 10 
  },

  textContainer: { 
    flex: 1, 
    marginLeft: 10 
  },

  name: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#c4db7dff', 
    fontFamily: 'Poppins_400Regular' 
  },
  artista: { 
    fontSize: 14, 
    color: '#c4db7dff', 
    fontFamily: 'Poppins_400Regular' 
  },
  album: { 
    fontSize: 14, 
    color: '#c4db7dff', 
    fontFamily: 'Poppins_400Regular' 
  },
  lancamento: { 
    fontSize: 12, 
    color: '#c4db7dff', 
    fontFamily: 'Poppins_400Regular' 
  },
  codigo: { 
    fontSize: 12, 
    color: '#c4db7dff', 
    fontFamily: 'Poppins_400Regular' 
  },
});
