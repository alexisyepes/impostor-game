import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import CategoryOptions from "../components/CategoryOptions";
import Colors from "../constants/colors";

const CategoryScreen = (props) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.btnsContainer}>
        <TouchableOpacity onPress={props.setScreenToSetupGameScreen}>
          <AntDesign name="stepbackward" size={24} color="yellow" />
        </TouchableOpacity>
        <TouchableOpacity onPress={props.setScreenToHome}>
          <AntDesign
            style={styles.icons}
            name="home"
            size={24}
            color="yellow"
          />
        </TouchableOpacity>
      </View>
      <Image
        style={{
          width: 520,
          height: 400,
          position: "absolute",
          marginTop: -40,
          top: 200,
          right: 0,
          left: -40,
          bottom: 0,
          zIndex: 0,
        }}
        source={require("../assets/spy.jpg")}
        resizeMode="cover"
      />

      <Text style={styles.fontHeading}>Selecciona Categoria</Text>
      <CategoryOptions
        category={props.category}
        setCategory={props.setCategory}
        setScreenToSetupGameScreen={props.setScreenToSetupGameScreen}
        setModalToStartGameVisible={props.setModalToStartGameVisible}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDarkest,
    paddingTop: 20,
  },
  fontHeading: {
    color: "white",
    fontSize: 20,
    textAlign: "center",
    marginTop: 10,
    fontFamily: "nexaRust-Slab",
  },
  btnsContainer: {
    zIndex: 1,
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  icons: {
    marginLeft: 100,
  },
});

export default CategoryScreen;
