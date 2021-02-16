import React, { useContext } from "react";
import { GameContext } from "../../context/PlayerContext";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import styles from "../../styles/categoryInfo";

const Comida = () => {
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
          {gameContext.language === "english" ? "Food" : "Comida"}
        </Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <FontAwesome5 name="pizza-slice" size={70} color="white" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          {gameContext.language === "english"
            ? "In this category, the Impostor must gather clues from the other players, without letting them know, so he or she can find the truth that hides behind the mysterious secret..."
            : "El impostor tendrá que reunir pistas de los demás jugadores sin que ellos lo noten, para así adivinar qué comida se esconde tras el misterioso secreto."}
        </Text>
      </View>
    </View>
  );
};

export default Comida;
