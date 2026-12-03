import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Artistas from "./Artistas";
import DetalhesArtistas from "./DetalhesArtistas";

const Stack = createNativeStackNavigator();

export default function StackArtistas() {
  return (

    <Stack.Navigator>

      <Stack.Screen
        name="Artistas"
        component={Artistas}
        options={{
          title: "Artistas",
          headerShown: false
        }}
      />

      <Stack.Screen
        name="DetalhesArtistas"
        component={DetalhesArtistas}
        options={{
          title: "Detalhes dos artistas"
        }}
      />

    </Stack.Navigator>

  );
}