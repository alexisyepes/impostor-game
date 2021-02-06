import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";
import StartGameButton from "../components/StartGameButton";
import Colors from "../constants/colors";

export default function HomeScreen(props) {
  const startGame = () => {
    props.setScreenToSetupGameScreen();
  };
  return (
    <View style={styles.container}>
      <Image
        style={{
          ...styles.image,
          width: 205,
          height: 220,
          zIndex: 2,
        }}
        source={require("../assets/emoticonFace.png")}
        resizeMode="cover"
      />
      <Text style={styles.fontHeading}>El Impostor</Text>

      <View style={{ marginTop: 20, zIndex: 2 }}>
        <StartGameButton onPressProp={startGame}>JUGAR</StartGameButton>
        <StartGameButton>Como se juega?</StartGameButton>
        <StartGameButton>Categorias</StartGameButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    zIndex: 2,
  },
  fontHeading: {
    color: "white",
    fontSize: 30,
    textAlign: "center",
    marginTop: 30,
    // fontWeight: "bold",
    zIndex: 2,
    fontFamily: "nexaRust-Slab",
  },
  image: {
    marginBottom: 30,
  },
});
