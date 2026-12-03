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
    backgroundColor: '#f5f5f5',
  },
  imagem: {
    width: 250,
    height: 250,
    borderRadius: 24,
    marginBottom: 18,
    borderWidth: 4,
    borderColor: '#d8e4ed',
  },
  titulo: {
    fontSize: 26,
    fontWeight: '900',
    color: '#222222',
    textAlign: 'center',
    marginBottom: 6,
  },
  informacao: {
    fontSize: 14,
    color: '#673ab7',
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 3,
  },
  sinopse: {
    fontSize: 15,
    color: '#222222',
    backgroundColor: '#d8e4ed',
    padding: 18,
    borderRadius: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#673ab7',
    width: '100%',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 14,
    marginBottom: 24,
    overflow: 'hidden',
  },
  botao: {
    backgroundColor: '#673ab7',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#673ab7',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  botaoVoltar: {
    backgroundColor: '#555555',
    width: '100%',
    paddingVertical: 15,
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