import React, { useContext } from "react";
import { GameContext } from "../../context/PlayerContext";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../constants/colors";
import styles from "../../styles/categoryInfo";

const Lugares = () => {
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
          {gameContext.language === "english" ? "Countries" : "Países"}
        </Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <Ionicons name="earth" size={70} color="white" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          {gameContext.language === "english"
            ? "What country is hiding behind the mysterious secret? A difficult job awaits to be done by the Impostor."
            : "Cual país del mundo se esconderá tras el misterioso secreto? Un trabajo complicado para el impostor..."}
        </Text>
      </View>
    </View>
  );
};

export default Lugares;
