import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image, Linking, Alert } from 'react-native';

const albuns = [
    {
      id: 1,
      nome: "Willoughby Tucker, I'll Always Love You",
      ano: 2025,
      genero: 'Rock Indie',
      imagem: require('../assets/will.png'),
      review: "Uma experiência extremamente emocional e diferente",
      url: 'https://open.spotify.com/intl-pt/album/3iSPMfhw4P30tFrROrbkFm',
    },
    {
      id: 3,
      nome: "Spring Forward",
      ano: 2026,
      genero: 'Pop Indie',
      imagem: require('../assets/spring.jpg'),
      review: "Extremamente divertido e inesquecível",
      url: 'https://open.spotify.com/intl-pt/album/61NGKj9SdXHHxDWU8ZsnaS',
    },
    {
      id: 5,
      nome: "Admirável Chip Novo",
      ano: 2003,
      genero: 'Rock',
      imagem: require('../assets/admire.jpg'),
      review: "Uma obra prima do rock brasileiro",
      url: 'https://open.spotify.com/intl-pt/album/6t9HEcqxPe5dsIlHyYwATK',
    },
    {
      id: 9,
      nome: "you seem pretty sad for a girl so in love",
      ano: 2026,
      genero: 'New Wave',
      imagem: require('../assets/you.jpg'),
      review: "Um emocionante capítulo da vida da artista em forma de álbum",
      url: 'https://open.spotify.com/intl-pt/album/3WZZF72ihlKPZBS4zSsNHl',
    },
    {
      id: 2,
      nome: "A Matter Of Time",
      ano: 2025,
      genero: 'Bossa Nova',
      imagem: require('../assets/matter.jpg'),
      review: "Uma tempestade perfeita",
      url: 'https://open.spotify.com/intl-pt/album/5rMOCuiWWbEBcHaKM69Hmv',
    },
    {
      id: 4,
      nome: "PRESSURE",
      ano: 2025,
      genero: 'Heavy Metal',
      imagem: require('../assets/pressure.jpg'),
      review: "Àlbum composto por emoções fortes e um instrumental complexo",
      url: 'https://open.spotify.com/intl-pt/album/4vIzHHL3D8TacHTRQzYIYe',
    },
    {
      id: 6,
      nome: "HIT ME HARD AND SOFT",
      ano: 2024,
      genero: 'Bedroom Pop',
      imagem: require('../assets/hitme.jpg'),
      review: "Merecia álbum do ano em 2024",
      url: 'https://open.spotify.com/intl-pt/album/7aJuG4TFXa2hmE4z1yxc3n',
    },
    {
      id: 7,
      nome: "Home Video",
      ano: 2021,
      genero: 'Indie Folk',
      imagem: require('../assets/home.jpg'),
      review: "Consegue transmitir tristeza e felicidade ao mesmo tempo",
      url: 'https://open.spotify.com/intl-pt/album/2nwfSapJ3YIq7Ofad4Vuh1',
    },
    {
      id: 8,
      nome: "Phoebe Bridgers",
      ano: 2020,
      genero: 'Indie Rock',
      imagem: require('../assets/punish.jpg'),
      review: "Álbum da década",
      url: 'https://open.spotify.com/intl-pt/album/6Pp6qGEywDdofgFC1oFbSH',
    },
];

export default function Lista({navigation}){
    const criaItem =({item}) => (
        <TouchableOpacity
            style = {styles.listaItem}
            onPress = {() => 
            navigation.navigate('DetalhesAlbum',
                {albuns: item }
             )}
          >
        <Image source={item.imagem}
        style={styles.listaImagem}
        />
        <View style={styles.listaDetalhes}>
        <Text style={styles.textoForte}>Cód: <Text style={styles.textoNormal}>{item.id}</Text></Text>
       <Text style={styles.textoForte}>Nome: <Text style={styles.textoNormal}>{item.nome}</Text></Text>
       <Text style={styles.textoForte}>Ano: <Text style={styles.textoNormal}>{item.ano}</Text></Text>
       <Text style={styles.textoForte}>Gênero: <Text style={styles.textoNormal}>{item.genero}</Text></Text>
      </View>
        </TouchableOpacity>
    )
    return (
         <View style={styles.listaContainer}>


      <FlatList
        data={albuns}
        renderItem={criaItem}
        keyExtractor={item => item.id.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.conteudoFlatList}

      />

    </View>
    )
}

const styles = StyleSheet.create({
  listaContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#F5EFE6',
  },
  conteudoFlatList: {
    paddingHorizontal: 22,
    alignItems: 'center',
    flexGrow: 0,
  },
  listaItem: {
    backgroundColor: '#FDFBF7',
    marginRight: 18,
    padding: 18,
    borderRadius: 18,
    width: 265,
    height: 410,
    flexDirection: 'column',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C8B6A6',
    borderTopWidth: 6,
    borderTopColor: '#3E2723',
    shadowColor: '#2B1B17',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  listaImagem: {
    width: 225,
    height: 225,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 2.5,
    borderColor: '#C89D66',
  },
  listaDetalhes: {
    width: '100%',
    alignItems: 'flex-start',
    paddingHorizontal: 4,
  },
  textoForte: {
    fontWeight: '800',
    fontSize: 14,
    color: '#795548',
    marginBottom: 4,
  },
  textoNormal: {
    fontWeight: '700',
    color: '#3E2723',
  },
});