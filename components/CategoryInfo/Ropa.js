import React, { useContext } from "react";
import { GameContext } from "../../context/PlayerContext";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../../styles/categoryInfo";

const Ropa = () => {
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
          {gameContext.language === "english" ? "Clothing" : "Ropa"}
        </Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <Ionicons name="shirt" size={70} color="white" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          {gameContext.language === "english"
            ? "What piece of clothing or accessory is the mysterious item? A task that the Impostor will achieve only if he or she can convince the others, by making them think the Impostor is someone else."
            : " Cual prenda de vestir o accesorio es el misterioso objeto? Una tarea que podrá lograr el impostor únicamente si puede convencer a los demás que Sí conoce el secreto."}
        </Text>
      </View>
    </View>
  );
};

export default Ropa;
