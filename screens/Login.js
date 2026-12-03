import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';

import { usuarioService } from '../data/database';

export default function Login({ navigation, db }) {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function entrar() {

        if (!email || !senha) {
            alert('Por favor insira seus dados');
            return;
        }

        try {
            const usuario = await usuarioService.login(
                db,
                email,
                senha
            );

            if (usuario) {

                alert('Login realizado com sucesso!');

                navigation.replace('Principal', {
                    usuario: {
                        id: usuario.id,
                        nome: usuario.nome,
                        email: usuario.email
                    }
                });

            } else {
                alert('Um dos campos foi preenchido incorretamente');
            }

        } catch (error) {
            console.log('Erro ao fazer login', error);
            alert('Erro no login');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>
                Entrar no catálogo
            </Text>

            <Text style={styles.texto}>
                Por favor se indentifique
            </Text>

            <TextInput
                style={styles.input}
                placeholder="E-mail"
                placeholderTextColor="#8D6E63"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                style={styles.input}
                placeholder="Senha"
                placeholderTextColor="#8D6E63"
                keyboardType="default"
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                value={senha}
                onChangeText={setSenha}
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={entrar}
            >
                <Text style={styles.textoBotao}>
                    Entrar
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.link}>
                    Ainda não possui uma conta?! Realize o cadastro!!!!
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
        shadowOffset: {
            width: 0,
            height: 4
        },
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