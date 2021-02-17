import React, { useContext } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import { AntDesign } from "@expo/vector-icons";
import HorizontalLine from "../components/HorizontalLine";

export default function HowToPlayScreen(props) {
  const gameContext = useContext(GameContext);
  return (
    <View style={styles.container}>
      <Image
        style={{
          width: 520,
          height: 900,
          position: "absolute",
          marginTop: -240,
          top: 200,
          right: 0,
          left: -40,
          bottom: 0,
          zIndex: 0,
        }}
        source={require("../assets/spy.jpg")}
        resizeMode="cover"
      />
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
      <HorizontalLine color={Colors.primary2} />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {gameContext.language === "english"
            ? "# of players: 3min - 10max"
            : "# de Jugadores: 3min - 10max"}
        </Text>
      </View>
      <HorizontalLine color={Colors.primary2} />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {gameContext.language === "english"
            ? "One player will be randomly chosen to be the Impostor"
            : "Un jugador sera escogido al azar para ser el impostor"}
        </Text>
      </View>
      <HorizontalLine color={Colors.primary2} />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {gameContext.language === "english"
            ? "The Impostor must fake it to make everyone believe the Impostor is someone else"
            : "El Impostor debe hacer creer a los demas que el Impostor es alguien mas"}
        </Text>
      </View>
      <HorizontalLine color={Colors.primary2} />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {gameContext.language === "english"
            ? "Pass the phone around the players to ask the questions on the screen about the chosen category"
            : "Pasa el telefono entre los jugadores para leer las preguntas de acuerdo a cada categoria"}
        </Text>
      </View>
      <HorizontalLine color={Colors.primary2} />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {gameContext.language === "english"
            ? "The score will be calculated when the players vote for the right Impostor and the Impostor votes for the right secret at the end of each round"
            : "El puntaje sera calculado cuando los jugadores votan por el Impostor, y el Impostor vota por lo que cree ser el secreto al final de cada ronda"}
        </Text>
      </View>
      <HorizontalLine color={Colors.primary2} />
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {gameContext.language === "english"
            ? "Play as many times as you like"
            : "Juega todas las veces que quieras"}
        </Text>
      </View>
      <HorizontalLine color={Colors.primary2} />
      <TouchableOpacity
        onPress={() => {
          props.navigation.navigate({ routeName: "Setup" });
        }}
      >
        <View style={{ ...styles.btn, marginTop: 20, paddingVertical: 5 }}>
          <Text style={styles.btnText}>
            {gameContext.language === "english" ? "PLAY NOW" : "JUGAR"}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    backgroundColor: Colors.primary,
    height: "100%",
  },
  infoContainer: {
    marginTop: 5,
    backgroundColor: Colors.backgroundDarkTransparent,
    padding: 10,
  },

  title: {
    textAlign: "center",
    fontSize: 26,
    fontFamily: "Abstract-Groovy",
    color: "white",
    marginVertical: 10,
  },
  infoText: {
    textAlign: "center",
    fontSize: 18,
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
