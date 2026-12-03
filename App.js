import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { setupDatabase } from "./data/database";

import Cadastro from "./screens/Cadastro";
import Login from "./screens/Login";
import Home from "./screens/Home";
import Lista from "./screens/Lista";
import DetalhesAlbum from "./screens/DetalhesAlbum";
import StackArtistas from "./screens/StackArtistas";
import Informacoes from "./screens/Informacoes";
import MeusAlbuns from "./screens/MeusAlbuns";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function MenuDrawer({ db, route }) {

    const usuario = route.params?.usuario;

    return (
        <Drawer.Navigator
            initialRouteName="Home"
            backBehavior="history"
            screenOptions={{
                headerStyle: { 
                    backgroundColor: "#3E2723",
                    borderBottomWidth: 2,
                    borderBottomColor: "#C89D66",
                },
                headerTintColor: "#F5EFE6",
                headerTitleStyle: {
                    fontWeight: "bold",
                    letterSpacing: 0.8,
                },
                drawerStyle: {
                    backgroundColor: "#F5EFE6",
                    borderRightWidth: 1,
                    borderRightColor: "#D7CCC8",
                },
                drawerActiveBackgroundColor: "#EAE0D5",
                drawerActiveTintColor: "#3E2723",
                drawerInactiveTintColor: "#795548",
                drawerLabelStyle: {
                    fontWeight: "600",
                    letterSpacing: 0.5,
                }
            }}
        >

            <Drawer.Screen
                name="Home"
                component={Home}
                initialParams={{ usuario: usuario }}
                options={{
                    title: "Início",
                    drawerLabel: "Início"
                }}
            />

            <Drawer.Screen
                name="Lista"
                component={Lista}
                initialParams={{ usuario: usuario }}
                options={{
                    title: "Listagem de álbuns",
                    drawerLabel: "Álbuns"
                }}
            />

            <Drawer.Screen
                name="DetalhesAlbum"
                component={DetalhesAlbum}
                initialParams={{ usuario: usuario }}
                options={{
                    title: "Detalhes do álbum",
                    drawerItemStyle: { display: "none" }
                }}
            />

            <Drawer.Screen
                name="Artistas"
                component={StackArtistas}
                options={{
                    title: "Artistas",
                    drawerLabel: "Artistas"
                }}
            />

            <Drawer.Screen
                name="Informacoes"
                component={Informacoes}
                options={{
                    title: "Informações",
                    drawerLabel: "Informações"
                }}
            />


            <Drawer.Screen
                name="MeusAlbuns"
                options={{
                    title: "Meus Álbuns",
                    drawerItemStyle: { display: "none" }
                }}
            >
                {(props) => (
                    <MeusAlbuns
                        {...props}
                        db={db}
                        usuario={usuario}
                    />
                )}
            </Drawer.Screen>

        </Drawer.Navigator>
    );
}

export default function App() {

    const [db, setDb] = useState(null);

    useEffect(() => {

        async function iniciarBanco() {
            try {
                const banco = await setupDatabase();
                setDb(banco);

            } catch (error) {
                console.log('Erro ao conectar com o banco:', error);
            }
        }

        iniciarBanco();

    }, []);

    if (!db) {
        return null;
    }

    return (
        <NavigationContainer>

            <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: "#3E2723",
                    },
                    headerTintColor: "#F5EFE6",
                    headerTitleStyle: {
                        fontWeight: "bold",
                        letterSpacing: 0.8,
                    },
                    contentStyle: {
                        backgroundColor: "#F5EFE6",
                    }
                }}
            >

                <Stack.Screen
                    name="Login"
                    options={{ title: "Login" }}
                >
                    {(props) => (
                        <Login {...props} db={db} />
                    )}
                </Stack.Screen>

                <Stack.Screen
                    name="Cadastro"
                    options={{ title: "Cadastro" }}
                >
                    {(props) => (
                        <Cadastro {...props} db={db} />
                    )}
                </Stack.Screen>

                <Stack.Screen
                    name="Principal"
                    options={{ headerShown: false }}
                >
                    {(props) => (
                        <MenuDrawer {...props} db={db} />
                    )}
                </Stack.Screen>

            </Stack.Navigator>

        </NavigationContainer>
    );
}