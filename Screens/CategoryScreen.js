import React, { useState, useContext } from "react";
import { GameContext } from "../context/PlayerContext";
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { AntDesign, Entypo } from "@expo/vector-icons";
import CategoryOptions from "../components/CategoryOptions";
import Colors from "../constants/colors";

const CategoryScreen = (props) => {
  const gameContext = useContext(GameContext);

  const backToSetupScreen = () => {
    props.navigation.navigate({ routeName: "Setup" });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.btnsContainer}>
        <TouchableOpacity
          onPress={() => props.navigation.navigate({ routeName: "Setup" })}
        >
          <View style={{ ...styles.buttonMenu, marginLeft: 15, marginTop: 10 }}>
            <AntDesign name="stepbackward" size={24} color={Colors.primary2} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            props.navigation.navigate({ routeName: "Home" });
          }}
        >
          <View style={styles.buttonMenu}>
            <Entypo name="home" size={30} color={Colors.primary2} />
          </View>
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

      <Text style={styles.fontHeading}>
        {gameContext.language === "english"
          ? "Choose Category"
          : "Selecciona Categoria"}{" "}
      </Text>
      <CategoryOptions backToSetupScreen={backToSetupScreen} />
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
    fontSize: 24,
    textAlign: "center",
    marginTop: 10,
    fontFamily: "Abstract-Groovy",
  },
  btnsContainer: {
    zIndex: 1,
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  icons: {
    marginLeft: 100,
  },
  buttonMenu: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 3,
    padding: 10,
    alignItems: "flex-end",
    marginVertical: 5,
  },
});

export default CategoryScreen;
