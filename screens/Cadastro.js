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
            value={nome}
            onChangeText={setNome}
            />
            <TextInput
            style={styles.input}
            placeholder="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            />
            <TextInput
            style={styles.input}
            placeholder="Senha"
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
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 34,
    fontWeight: '900',
    color: '#673ab7',
    marginBottom: 8,
    letterSpacing: -0.8,
  },
  texto: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  input: {
    width: '100%',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 18,
    marginBottom: 14,
    fontSize: 16,
    color: '#222222',
    borderWidth: 2,
    borderColor: '#d8e4ed',
  },
  botao: {
    backgroundColor: '#673ab7',
    width: '100%',
    paddingVertical: 17,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 22,
    shadowColor: '#673ab7',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 5,
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  link: {
    color: '#673ab7',
    fontSize: 15,
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginTop: 6,
  },
});
