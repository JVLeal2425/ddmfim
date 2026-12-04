import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { usuarioService } from '../data/database';

export default function Cadastro({ navigation, db }) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function cadastrar() {
        if (!nome || !email || !senha) {
            alert('Por favor, preencha todos os campos');
            return;
        }
        try {
            await usuarioService.create(db, nome, email, senha);

            alert('Muito Bem! Cadastro realizado com sucesso!');

            setNome('');
            setEmail('');
            setSenha('');

        } catch (error) {
            alert('Não foi possível realizar o cadastro. Por favor verifique os seus dados.');
        }
    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Criar conta
            </Text>

            <Text style={styles.texto}>
                Cadastre-se para organizar seus álbuns favoritos!
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Nome"
                placeholderTextColor="#8D6E63"
                value={nome}
                onChangeText={setNome}
            />
            <TextInput
                style={styles.input}
                placeholder="E-mail"
                placeholderTextColor="#8D6E63"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Senha"
                placeholderTextColor="#8D6E63"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
            />
            <TouchableOpacity
                style={styles.botao}
                onPress={cadastrar}
            >
                <Text style={styles.textoBotao}>
                    Cadastrar
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
            >
                <Text style={styles.link}>
                    Já possui uma conta? Entrar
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
        marginBottom: 8,
        letterSpacing: 0.5,
        textAlign: 'center',
    },
    texto: {
        fontSize: 15,
        color: '#6D4C41',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 32,
        fontStyle: 'italic',
    },
    input: {
        width: '100%',
        backgroundColor: '#FDFBF7',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        marginBottom: 14,
        fontSize: 16,
        color: '#3E2723',
        borderWidth: 1.5,
        borderColor: '#C8B6A6',
    },
    botao: {
        backgroundColor: '#3E2723',
        width: '100%',
        paddingVertical: 17,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 22,
        borderWidth: 1.5,
        borderColor: '#C89D66',
        shadowColor: '#2B1B17',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 4,
    },
    textoBotao: {
        color: '#F5EFE6',
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
    },
    link: {
        color: '#795548',
        fontSize: 14,
        fontWeight: '700',
        textDecorationLine: 'underline',
        textAlign: 'center',
        marginTop: 6,
    },
});
