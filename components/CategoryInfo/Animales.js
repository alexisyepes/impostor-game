import React, { useContext } from "react";
import { GameContext } from "../../context/PlayerContext";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import styles from "../../styles/categoryInfo";

const Animales = () => {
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
          {gameContext.language === "english" ? "Animals" : "Animales"}
        </Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <FontAwesome5 name="dog" size={70} color="white" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          {gameContext.language === "english"
            ? "In this category, the Impostor must guess the mysterious animal or insect that hides in the game."
            : " En esta categoría, el impostor tendrá que adivinar el misterioso animal o insecto que se esconde en el juego."}
        </Text>
      </View>
    </View>
  );
};

export default Animales;
