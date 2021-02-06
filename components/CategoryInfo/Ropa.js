import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../constants/colors";
import styles from "../../styles/categoryInfo";

const Ropa = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          alignItems: "center",
          borderBottomColor: "white",
          borderBottomWidth: 2,
        }}
      >
        <Text style={styles.title}>Ropa</Text>
      </View>
      <View style={{ alignItems: "center", marginTop: 15 }}>
        <Ionicons name="shirt" size={70} color="white" />
      </View>
      <View style={{ padding: 10 }}>
        <Text style={styles.text}>
          Cual prenda de vestir o accesorio es el misterioso objeto? Una tarea
          que podrá lograr el impostor únicamente si puede convencer a los demás
          que Sí conoce el secreto.
        </Text>
      </View>
    </View>
  );
};

export default Ropa;
