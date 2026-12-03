import { StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';


export default function Home({ navigation }) {

  function sair() {

        navigation.getParent()?.reset({
            index: 0,
            routes: [{ name: 'Login' }]
        });
    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Catálogo Musical
            </Text>

            <Text style={styles.texto}>
                Veja álbuns em alta no nosso site!
            </Text>

            <TouchableOpacity
                style={styles.botao}
                onPress={() => navigation.navigate('Lista')}
            >
                <Text style={styles.textoBotao}>
                    Ver Alguns Albuns
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botao}
                onPress={() => navigation.navigate('MeusAlbuns')}
            >
                <Text style={styles.textoBotao}>
                    Seu Catálogo
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                            style={styles.botao}
                            onPress={sair}
                        >
                            <Text style={styles.textoBotao}>
                                Sair de sua conta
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
        backgroundColor: '#F5F0FF',
    },

    imagem: {
        width: 180,
        height: 180,
        marginBottom: 20,
    },

    titulo: {
        fontSize: 38,
        fontWeight: '900',
        color: '#6D28D9',
        textAlign: 'center',
        marginBottom: 16,
        letterSpacing: -1,
    },

    texto: {
        fontSize: 16,
        color: '#675579',
        backgroundColor: '#FFFFFF',
        paddingVertical: 18,
        paddingHorizontal: 24,
        borderRadius: 16,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 40,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#DDD0F5',
        width: '100%',
    },

    botao: {
        backgroundColor: '#8B5CF6',
        width: '100%',
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: '#8B5CF6',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 6,
    },

    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
});