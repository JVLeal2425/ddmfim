import { StyleSheet, Text, View } from "react-native";

export default function Informacoes() {

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Sobre o app
      </Text>

      <Text style={styles.texto}>
        O app tem como público alvo amantes de música,
        trazendo seus albums e artistas favoritos!
      </Text>
    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F5EFE6',
  },
  titulo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#3E2723',
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  texto: {
    fontSize: 16,
    color: '#3E2723',
    backgroundColor: '#FDFBF7',
    padding: 22,
    borderTopLeftRadius: 18,
    borderBottomRightRadius: 18,
    borderTopRightRadius: 6,
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: '#C8B6A6',
    borderLeftWidth: 6,
    borderLeftColor: '#3E2723',
    textAlign: 'justify',
    lineHeight: 24,
    marginBottom: 16,
    overflow: 'hidden',
    fontStyle: 'italic',
  },
});