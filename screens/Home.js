import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';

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
                style={[styles.botao, styles.botaoSair]}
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
        backgroundColor: '#F5EFE6',
    },

    imagem: {
        width: 180,
        height: 180,
        marginBottom: 20,
    },

    titulo: {
        fontSize: 36,
        fontWeight: '900',
        color: '#3E2723',
        textAlign: 'center',
        marginBottom: 16,
        letterSpacing: 0.5,
    },

    texto: {
        fontSize: 16,
        color: '#6D4C41',
        backgroundColor: '#FDFBF7',
        paddingVertical: 18,
        paddingHorizontal: 24,
        borderRadius: 12,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 36,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: '#C8B6A6',
        width: '100%',
        fontStyle: 'italic',
    },

    botao: {
        backgroundColor: '#3E2723',
        width: '100%',
        paddingVertical: 18,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: '#C89D66',
        shadowColor: '#2B1B17',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 4,
    },

    botaoSair: {
        backgroundColor: '#795548',
        borderColor: '#A1887F',
        marginTop: 8,
    },

    textoBotao: {
        color: '#F5EFE6',
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
    },
});