import React from "react";
import { View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Colors from "../../constants/colors";
import styles from "../../styles/categoryInfo";

const Deportes = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          alignItems: "center",
          borderBottomColor: "white",
          borderBottomWidth: 2,
        }}
      >
        <Text style={styles.title}>Deportes</Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <MaterialIcons name="sports-soccer" size={70} color="white" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          En esta categoría, una gran variedad de deportes pondrá a prueba hasta
          al más astuto de los impostores.
        </Text>
      </View>
    </View>
  );
};

export default Deportes;
