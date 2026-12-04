import { FlatList, StyleSheet, Text, View, TouchableOpacity } from "react-native";

import * as Speech from "expo-speech";

const artistas = [

  {id: "1", nome: "Ethel Cain", albuns: "Willoughby Tucker, I'll Always Love You"},

  {id: "2", nome: "Laufey", albuns: "A Matter Of Time"},

  {id: "3", nome: "Florence Road", albuns: "Spring Forward"},

  {id: "4", nome: "Julia Wolf", albuns: "PRESSURE"},

  {id: "5", nome: "Pitty", albuns: "Admirável Chip Novo"},

  {id: "6", nome: "Billie Eilish", albuns: "HIT ME HARD AND SOFT"},

  {id: "7", nome: "Lucy Dacus", albuns: "Home Video"},

  {id: "8", nome: "Phoebe Bridgers", albuns: "Punisher"},

  {id: '9', nome: 'Olivia Rodrigo', albuns: 'you seem pretty sad for a girl so in love'}

];

export default function Artistas({ navigation }) {

  const falar = (nome) => {

    Speech.speak(nome, {

      language: "en-US",

      pitch: 1.0,

      rate: 1.0

    });

  };

  const criaItem = ({ item }) => (

    <TouchableOpacity

      style={styles.item}

      onPress={() => {

        falar(item.nome);

        navigation.navigate("DetalhesArtistas", {
          artistas: item
        });

      }}

    >

      <Text style={styles.nome}>
        {item.nome}
      </Text>

      <Text style={styles.albuns}>
        Álbum: {item.albuns}
      </Text>

    </TouchableOpacity>

  );

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Artistas
      </Text>

      <Text style={styles.subtitulo}>
        Toque em um artista para ouvir seu nome
      </Text>

      <FlatList

        data={artistas}

        renderItem={criaItem}

        keyExtractor={item => item.id}

        showsVerticalScrollIndicator={false}

      />

    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 22,
    backgroundColor: '#F5EFE6',
  },
  titulo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#3E2723',
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  subtitulo: {
    fontSize: 12,
    textAlign: 'center',
    color: '#6D4C41',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 22,
    fontStyle: 'italic',
  },
  item: {
    backgroundColor: '#FDFBF7',
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 14,
    borderTopLeftRadius: 18,
    borderBottomRightRadius: 18,
    borderTopRightRadius: 6,
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: '#C8B6A6',
    borderLeftWidth: 6,
    borderLeftColor: '#3E2723',
    shadowColor: '#2B1B17',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  nome: {
    fontSize: 20,
    fontWeight: '900',
    color: '#3E2723',
    marginBottom: 4,
  },
  albuns: {
    fontSize: 14,
    color: '#795548',
    fontWeight: '700',
    fontStyle: 'italic',
  },
});