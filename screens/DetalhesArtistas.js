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
    backgroundColor: '#F5EFE6',
  },
  titulo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#3E2723',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  informacao: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3E2723',
    backgroundColor: '#FDFBF7',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C8B6A6',
    borderTopWidth: 5,
    borderTopColor: '#3E2723',
    textAlign: 'center',
    width: '100%',
    marginBottom: 32,
    overflow: 'hidden',
    fontStyle: 'italic',
  },
  botaoVoltar: {
    backgroundColor: '#795548',
    width: '100%',
    paddingVertical: 16,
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