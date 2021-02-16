import React, { useContext } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import { AntDesign } from "@expo/vector-icons";

export default function HowToPlayScreen(props) {
  const gameContext = useContext(GameContext);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => {
          props.navigation.navigate({ routeName: "Home" });
        }}
      >
        <View style={styles.btn}>
          <Text style={styles.btnText}>
            <AntDesign name="home" size={30} color="white" />
          </Text>
        </View>
      </TouchableOpacity>
      <Text style={styles.title}>
        {gameContext.language === "english" ? "How to play?" : "Como se juega?"}
      </Text>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}># of players: 3min - 8max</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          One player will be randomly chosen to be the Impostor
        </Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          The Impostor must fake it to make everyone believes the Impostor is
          someone else
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
  },
  infoContainer: {
    marginTop: 10,
    backgroundColor: Colors.primary,
    padding: 10,
  },

  title: {
    textAlign: "center",
    fontSize: 26,
    fontFamily: "Abstract-Groovy",
  },
  infoText: {
    textAlign: "center",
    fontSize: 20,
    fontFamily: "Abstract-Groovy",
    color: "white",
  },
  btn: {
    backgroundColor: Colors.primary2,
    marginBottom: 10,
  },
  btnText: {
    textAlign: "center",
    color: "white",
    fontSize: 20,
  },
});
