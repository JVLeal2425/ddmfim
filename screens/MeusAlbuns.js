import { useState, useEffect } from 'react';

import { albumService } from '../data/database';

import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput, Alert, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';

export default function SeusAlbuns({ navigation, db, usuario }) {

    const [albuns, setAlbuns] = useState([]);
    const [nome, setNome] = useState('');
    const [ano, setAno] = useState('');
    const [genero, setGenero] = useState('');
    const [idEdicao, setIdEdicao] = useState(null);

    const usuarioId = usuario?.id;

    async function carregarAlbuns() {

        if (!db || !usuarioId) {
            return;
        }

        try {
            const resultado = await albumService.getAll(
                db,
                usuarioId
            );

            setAlbuns(resultado);

        } catch (error) {
            console.log('Erro ao carregar seus álbuns:', error);
        }
    }

    useEffect(() => {

        carregarAlbuns();

    }, [db, usuarioId]);

    // Cadastrar ou atualizar álbum
    async function cadastrarAlbum() {

        if (!nome.trim() || !ano.trim() || !genero.trim()) {
            alert('Insira os dados');
            return;
        }

        if (!Number.isInteger(Number(ano))) {
            alert('Ano inválido');
            return;
        }

        Keyboard.dismiss();

        try {

            if (idEdicao === null) {

                await albumService.create(
                    db,
                    nome,
                    Number(ano),
                    genero,
                    null,
                    usuarioId
                );

                alert('Álbum cadastrado. Parabéns');

            } else {

                await albumService.update(
                    db,
                    idEdicao,
                    nome,
                    Number(ano),
                    genero,
                    null,
                    usuarioId
                );

                alert('O álbum foi atualizado');
            }

            cancelarEdicao();

            await carregarAlbuns();

        } catch (error) {

            console.log('Erro ao salvar:', error);
            alert('Erro ao salvar, tente novamente');
        }
    }

    async function excluirAlbum(id) {

        Alert.alert(
            'Confirmar exclusão da mídia',
            'Deseja mesmo excluir?',
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },

                {
                    text: 'Excluir',
                    style: 'destructive',

                    onPress: async () => {

                        try {

                            await albumService.delete(
                                db,
                                id,
                                usuarioId
                            );

                            if (idEdicao === id) {
                                cancelarEdicao();
                            }

                            alert('Álbum excluído');

                            await carregarAlbuns();

                        } catch (error) {

                            console.log(
                                'Erro ao excluir:',
                                error
                            );

                            alert('Erro ao excluir. Tente novamente');
                        }
                    }
                }
            ]
        );
    }

    function editarAlbum(item) {

        setIdEdicao(item.id);
        setNome(item.nome);
        setAno(item.ano?.toString() || '');
        setGenero(item.genero || '');
    }

    function cancelarEdicao() {

        setIdEdicao(null);
        setNome('');
        setAno('');
        setGenero('');

        Keyboard.dismiss();
    }

    if (!usuarioId) {

        return (
            <View style={styles.container}>

                <Text style={styles.texto}>
                    Faça login primeiro
                </Text>

                <TouchableOpacity
                    style={styles.botao}
                    onPress={sair}
                >
                    <Text style={styles.textoBotao}>
                        Voltar para o login
                    </Text>
                </TouchableOpacity>

            </View>
        );
    }

    const criaItem = ({ item }) => (

        <View style={styles.listaItem}>

            <Text style={styles.textoForte}>
                Nome: <Text style={styles.textoNormal}>
                    {item.nome}
                </Text>
            </Text>

            <Text style={styles.textoForte}>
                Ano: <Text style={styles.textoNormal}>
                    {item.ano}
                </Text>
            </Text>

            <Text style={styles.textoForte}>
                Gênero: <Text style={styles.textoNormal}>
                    {item.genero}
                </Text>
            </Text>

            <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => editarAlbum(item)}
            >
                <Text style={styles.textoBotaoEditar}>
                    Editar álbum
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botaoExcluir}
                onPress={() => excluirAlbum(item.id)}
            >
                <Text style={styles.textoBotao}>
                    Excluir o álbum
                </Text>
            </TouchableOpacity>

        </View>
    );

    return (

            <FlatList
                style={styles.container}
                contentContainerStyle={styles.conteudoLista}
                data={albuns}
                renderItem={criaItem}
                keyExtractor={item => item.id.toString()}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                showsVerticalScrollIndicator={false}

                ListHeaderComponent={

                    <View>

                        <Text style={styles.titulo}>
                            Seus Álbuns
                        </Text>

                        <Text style={styles.texto}>
                            Bem vindo, {usuario.nome}.
                        </Text>
                        <Text style={styles.texto}>
                            Organizen seus álbuns
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Nome do álbum"
                            placeholderTextColor="#8D6E63"
                            keyboardType="default"
                            value={nome}
                            onChangeText={setNome}
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Ano do lançamento"
                            placeholderTextColor="#8D6E63"
                            keyboardType="number-pad"
                            maxLength={4}
                            value={ano}
                            onChangeText={setAno}
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Gênero"
                            placeholderTextColor="#8D6E63"
                            keyboardType="default"
                            value={genero}
                            onChangeText={setGenero}
                        />

                        <TouchableOpacity
                            style={styles.botao}
                            onPress={cadastrarAlbum}
                        >
                            <Text style={styles.textoBotao}>
                                {idEdicao === null
                                    ? 'Cadastrar o álbum'
                                    : 'Salvar suas alterações'}
                            </Text>
                        </TouchableOpacity>

                        {idEdicao !== null && (

                            <TouchableOpacity
                                style={styles.botaoCancelar}
                                onPress={cancelarEdicao}
                            >
                                <Text style={styles.textoBotao}>
                                    Cancelar a edição do álbum
                                </Text>
                            </TouchableOpacity>

                        )}

                    </View>
                }

                ListEmptyComponent={

                    <Text style={styles.texto}>
                        O cadastro dos álbuns ainda não foi realizado
                    </Text>

                }
            />


    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F5EFE6',
    },

    conteudoLista: {
        paddingBottom: 40,
    },

    titulo: {
        fontSize: 32,
        fontWeight: '900',
        color: '#3E2723',
        marginBottom: 8,
        textAlign: 'center',
        letterSpacing: 0.5,
    },

    texto: {
        fontSize: 15,
        color: '#6D4C41',
        textAlign: 'center',
        marginBottom: 14,
        fontStyle: 'italic',
    },

    listaItem: {
        backgroundColor: '#FDFBF7',
        marginBottom: 16,
        padding: 20,
        borderTopLeftRadius: 18,
        borderBottomRightRadius: 18,
        borderTopRightRadius: 6,
        borderBottomLeftRadius: 6,
        borderWidth: 1,
        borderColor: '#C8B6A6',
        borderLeftWidth: 6,
        borderLeftColor: '#3E2723',
        shadowColor: '#2B1B17',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },

    textoForte: {
        fontWeight: '800',
        fontSize: 15,
        color: '#795548',
        marginBottom: 4,
    },

    textoNormal: {
        fontWeight: '700',
        color: '#3E2723',
    },

    input: {
        backgroundColor: '#FDFBF7',
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 12,
        marginBottom: 10,
        borderWidth: 1.5,
        borderColor: '#C8B6A6',
        fontSize: 15,
        color: '#3E2723',
    },

    botao: {
        backgroundColor: '#3E2723',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 6,
        marginBottom: 16,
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
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },

    botaoEditar: {
        backgroundColor: '#C89D66',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 12,
        borderWidth: 1,
        borderColor: '#A17A47',
    },

    textoBotaoEditar: {
        color: '#3E2723',
        fontSize: 14,
        fontWeight: '800',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },

    botaoExcluir: {
        backgroundColor: '#8D3B24',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8,
        borderWidth: 1,
        borderColor: '#6D2B18',
    },

    botaoCancelar: {
        backgroundColor: '#795548',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 18,
        borderWidth: 1.5,
        borderColor: '#A1887F',
    },

    botaoSair: {
        backgroundColor: '#795548',
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 16,
    },
});