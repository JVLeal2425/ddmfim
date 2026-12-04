import React from 'react';

import { StyleSheet, Text, View, Image, TouchableOpacity, Linking } from 'react-native';

export default function DetalhesAlbum({ route, navigation }) {

  const { albuns } = route.params;

  return (

    <View style={styles.container}>

      <Image
        source={albuns.imagem}
        style={styles.imagem}
      />

      <Text style={styles.titulo}>
        {albuns.nome}
      </Text>

      <Text style={styles.informacao}>
        Ano: {albuns.ano}
      </Text>

      <Text style={styles.informacao}>
        Gênero: {albuns.genero}
      </Text>

      <Text style={styles.sinopse}>
        {albuns.critica}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => Linking.openURL(albuns.url)}
      >
        <Text style={styles.textoBotao}>
          Ouvir álbum
        </Text>
      </TouchableOpacity>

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
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F5EFE6',
  },
  imagem: {
    width: 250,
    height: 250,
    borderRadius: 16,
    marginBottom: 18,
    borderWidth: 3,
    borderColor: '#C89D66',
  },
  titulo: {
    fontSize: 26,
    fontWeight: '900',
    color: '#3E2723',
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: 0.4,
  },
  informacao: {
    fontSize: 13,
    color: '#795548',
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 3,
  },
  sinopse: {
    fontSize: 15,
    color: '#3E2723',
    backgroundColor: '#FDFBF7',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C8B6A6',
    borderLeftWidth: 5,
    borderLeftColor: '#3E2723',
    width: '100%',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 14,
    marginBottom: 24,
    overflow: 'hidden',
    fontStyle: 'italic',
  },
  botao: {
    backgroundColor: '#3E2723',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: '#C89D66',
    shadowColor: '#2B1B17',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  botaoVoltar: {
    backgroundColor: '#795548',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#A1887F',
  },
  textoBotao: {
    color: '#F5EFE6',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
});