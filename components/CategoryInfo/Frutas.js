import React, { useContext } from "react";
import { GameContext } from "../../context/PlayerContext";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import Colors from "../../constants/colors";
import styles from "../../styles/categoryInfo";

const Frutas = () => {
  const gameContext = useContext(GameContext);

  return (
    <View style={styles.container}>
      <View
        style={{
          alignItems: "center",
          borderBottomColor: "white",
          borderBottomWidth: 2,
        }}
      >
        <Text style={styles.title}>
          {" "}
          {gameContext.language === "english" ? "Fruits" : "Frutas"}
        </Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <FontAwesome5 color="white" size={70} name="apple-alt" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          {gameContext.language === "english"
            ? "Will the Impostor be able to guess the fruit which the other players already know? The cleverness will play the most important role in this category."
            : " Podrá el impostor adivinar la fruta que todos los otros jugadores ya          conocen? La astucia jugará el más importante papel aquí."}
        </Text>
      </View>
    </View>
  );
};

export default Frutas;
