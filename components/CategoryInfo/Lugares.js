import React from "react";
import { View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Colors from "../../constants/colors";
import styles from "../../styles/categoryInfo";

const Lugares = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          alignItems: "center",
          borderBottomColor: "white",
          borderBottomWidth: 2,
        }}
      >
        <Text style={styles.title}>Lugares</Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <MaterialIcons name="place" size={70} color="white" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          Cual parte del mundo se esconderá tras el misterioso secreto? Un
          trabajo complicado para el impostor...
        </Text>
      </View>
    </View>
  );
};

export default Lugares;
