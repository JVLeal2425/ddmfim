import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, Alert, Image } from 'react-native';
import * as SQLite from 'expo-sqlite';
import * as ImagePicker from 'expo-image-picker';
import { setupDatabase, albumService, usuarioService } from '../data/database';

export default function Albuns() {
  const [banco, setBanco] = useState<SQLite.SQLiteDatabase | null>(null);
  const [album, setAlbum] = useState<string>('');
  const [idEditando, setIdEditando] = useState<number | null>(null);
  const [listaAlbum, setListaAlbum] = useState<Album[]>([]);


  const [imagemPreviewEdicao, setImagemPreviewEdicao] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      const db = await setupDatabase();
      setBanco(db);
      carregarAlbuns(db);
    }
    init();
  }, []);

  async function carregarAlbuns(db: SQLite.SQLiteDatabase) {
    const dados = await dbService.getAll(db);
    setListaAlbum(dados);
  }


  async function salvarAlbum() {
    if (album.trim() === '' || !banco) return;



    try {
      if (idEditando) {
        const albumAtual = listaAlbum.find(t => t.id === idEditando);

        // Usa a nova imagem (se houver), senão mantém a antiga
       // const imagemParaSalvar = imagemPreviewEdicao !== undefined
           // ? imagemPreviewEdicao
          // : (albumAtual?.imagem || null);

        await dbService.update(banco, idEditando, album, albumAtual?.imagem || null);
        setIdEditando(null);
      } else {
        if (idEditando) {

          const albumAtual = listaAlbum.find(t => t.id === idEditando);
          await dbService.update(banco, idEditando, album, albumAtual?.imagem || null);
          setIdEditando(null);
        } else {

          await dbService.create(banco, album, null);
        }

        setAlbum('');
        setImagemPreviewEdicao(null);
        carregarAlbuns(banco);
        // Passa a imagem selecionada na criação, se existir
        await dbService.create(banco, album, imagemPreviewEdicao || null);
      }

      setAlbum('');
      setImagemPreviewEdicao(null);
      await carregarAlbuns(banco); // Aguarda recarregar a lista

    } catch (error) {
      console.error("Erro ao salvar álbum:", error);
    }
  }

  async function removerAlbum(id: number) {
    if (!banco) return;
    Alert.alert("Excluir Album", "Deseja remover este album e sua foto?", [
      { text: "Cancelar" },
      {
        text: "Sim", onPress: async () => {
          await dbService.delete(banco, id);
          carregarAlbuns(banco);
        }
      }
    ]);
  }

  function prepararEdicao(item: Album) {
    setAlbum(item.nome);
    setIdEditando(item.id);
    setImagemPreviewEdicao(item.imagem || null);
  }


  async function atualizarFotoDoAlbum(idAlbum: number, novaImagem: string | null) {
    if (!banco) return;
    const albumAtual = listaAlbum.find(t => t.id === idAlbum);
    if (!albumAtual) return;


    await dbService.update(banco, idAlbum, albumAtual.nome, novaImagem);
    carregarAlbuns(banco);
  }

  async function tirarFoto(idAlbum: number) {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) {
      Alert.alert("Atenção", "Precisamos de permissão para usar a câmera.");
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!resultado.canceled) {
      await atualizarFotoDoAlbum(idAlbum, resultado.assets[0].uri);
    }
  }

  async function abrirGaleria(idAlbum: number) {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!resultado.canceled) {
      await atualizarFotoDoAlbum(idAlbum, resultado.assets[0].uri);
    }
  }

  async function removerFotoAlbum(idAlbum: number) {
    Alert.alert("Excluir Foto", "Deseja remover a foto deste album?", [
      { text: "Cancelar" },
      {
        text: "Sim", onPress: async () => {
          await atualizarFotoDoAlbum(idAlbum, null);
        }
      }
    ]);
  }


  return (
    <View style={styles.container} >
      <Text style={styles.titulo}> Gerenciador de Albuns </Text>

      {
        idEditando && imagemPreviewEdicao && (
          <Image source={{ uri: imagemPreviewEdicao }} style={styles.previewImagemEdicao} />
        )
      }

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Adicionar Album!"
          value={album}
          onChangeText={setAlbum}
        />
        <TouchableOpacity style={[styles.botao, idEditando ? { backgroundColor: '#FFA500' } : {}]} onPress={salvarAlbum} >
          <Text style={styles.textoBotao}> {idEditando ? "OK" : "Salvar"} </Text>
        </TouchableOpacity>
      </View>

      < FlatList
        data={listaAlbum}
        keyExtractor={(item) => item.id.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.cardAlbum} >
            <View style={styles.conteudoAlbum}>


              {
                item.imagem && (
                  <Image source={{ uri: item.imagem }} style={styles.imagemLista} />
                )}

              <View style={{ flex: 1 }}>
                <Text style={styles.textoAlbum}> {item.nome} </Text>


                < View style={styles.containerBotoesFotoAlbum} >
                  {!item.imagem ? (
                    <Text style={styles.textoSemFoto} > Sem foto </Text>
                  ) : (
                    <TouchableOpacity style={styles.botaoAcaoFotoAlbum} onPress={() => removerFotoAlbum(item.id)}>
                      <Text style={styles.textoBotaoAcaoFotoAlbum}>❌ Remover Foto </Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity style={styles.botaoAcaoFotoAlbum} onPress={() => tirarFoto(item.id)}>
                    <Text style={styles.textoBotaoAcaoFotoAlbum}>📷 Câmera </Text>
                  </TouchableOpacity>
                  < TouchableOpacity style={styles.botaoAcaoFotoAlbum} onPress={() => abrirGaleria(item.id)}>
                    <Text style={styles.textoBotaoAcaoFotoAlbum}>🖼️ Galeria </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>


            < View style={styles.acoes} >
              <TouchableOpacity onPress={() => prepararEdicao(item)}>
                <Text style={{ color: 'blue', marginRight: 15 }}> Editar </Text>
              </TouchableOpacity>
              < TouchableOpacity onPress={() => removerAlbum(item.id)}>
                <Text style={{ color: 'red' }}> Excluir </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', paddingTop: 60, paddingHorizontal: 20 },
  titulo: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a', textAlign: 'center' },
  inputContainer: { flexDirection: 'row', marginBottom: 25 },
  input: { flex: 1, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#dcdcdc', borderRadius: 10, padding: 12, fontSize: 16 },
  botao: { backgroundColor: '#4CAF50', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20, borderRadius: 10, marginLeft: 10 },
  textoBotao: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },

  previewImagemEdicao: { width: 100, height: 100, borderRadius: 8, marginBottom: 15, alignSelf: 'center' },

  cardAlbum: { backgroundColor: '#FFF', borderRadius: 12, padding: 18, marginBottom: 12, borderLeftWidth: 5, borderLeftColor: '#4CAF50', elevation: 3, flexDirection: 'column' },
  conteudoAlbum: { flexDirection: 'row', alignItems: 'center', flex: 1, marginBottom: 15 },
  imagemLista: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  textoAlbum: { fontSize: 18, color: '#333', flexShrink: 1, fontWeight: 'bold' },

  containerBotoesFotoAlbum: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8, alignItems: 'center' },
  botaoAcaoFotoAlbum: { backgroundColor: '#e0e0e0', paddingVertical: 6, paddingHorizontal: 8, borderRadius: 5 },
  textoBotaoAcaoFotoAlbum: { color: '#333', fontSize: 12, fontWeight: 'bold' },
  textoSemFoto: { color: '#999', fontSize: 12, fontStyle: 'italic' },

  acoes: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10 }
});