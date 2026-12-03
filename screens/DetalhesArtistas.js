import React from "react";

import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity
} from "react-native";

export default function DetalhesArtistas({ route, navigation }) {

  const { artistas } = route.params;

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        {artistas.nome}
      </Text>

      <Text style={styles.informacao}>
        Álbum: {artistas.albuns}
      </Text>

      <TouchableOpacity

        style={styles.botaoVoltar}

        onPress={() => navigation.goBack()}

      >

        <Text style={styles.textoBotao}>
          Voltar
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#673ab7',
    textAlign: 'center',
    marginBottom: 16,
  },
  informacao: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
    backgroundColor: '#d8e4ed',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderRadius: 22,
    borderTopWidth: 5,
    borderTopColor: '#673ab7',
    textAlign: 'center',
    width: '100%',
    marginBottom: 32,
    overflow: 'hidden',
  },
  botaoVoltar: {
    backgroundColor: '#555555',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});