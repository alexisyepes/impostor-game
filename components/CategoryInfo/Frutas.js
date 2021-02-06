import React from "react";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import Colors from "../../constants/colors";
import styles from "../../styles/categoryInfo";

const Frutas = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          alignItems: "center",
          borderBottomColor: "white",
          borderBottomWidth: 2,
        }}
      >
        <Text style={styles.title}>Frutas</Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <FontAwesome5 color="white" size={70} name="apple-alt" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          Podrá el impostor adivinar la fruta que todos los otros jugadores ya
          conocen? La astucia jugará el más importante papel aquí.
        </Text>
      </View>
    </View>
  );
};

export default Frutas;
