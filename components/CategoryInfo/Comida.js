import React from "react";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import Colors from "../../constants/colors";
import styles from "../../styles/categoryInfo";

const Comida = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          alignItems: "center",
          borderBottomColor: "white",
          borderBottomWidth: 2,
        }}
      >
        <Text style={styles.title}>Comida</Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <FontAwesome5 name="pizza-slice" size={70} color="white" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          El impostor tendrá que reunir pistas de los demás jugadores sin que
          ellos lo noten, para así adivinar qué comida se esconde tras el
          misterioso secreto.
        </Text>
      </View>
    </View>
  );
};

export default Comida;
