import React, { useContext, useState, useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";

const ResultsScreen = () => {
  const gameContext = useContext(GameContext);
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    let player = gameContext.players.filter((player) => player);
    player.totalScore = player.totalScore + player.score;
    const playersSorted = gameContext.players.sort((a, b) => {
      return b.score - a.score;
    });

    setPlayers(playersSorted);

    return () => {
      console.log("hello");
    };
  }, [players]);

  return (
    <View>
      <Text
        style={{
          color: "yellow",
          fontSize: 20,
          fontFamily: "nexaRust-Slab",
          textAlign: "center",
        }}
      >
        Tabla de Resultados
      </Text>
      {players.map((player) => {
        return (
          <View
            style={{
              flexDirection: "row",
              alignSelf: "center",
              justifyContent: "center",
              justifyContent: "space-between",
              backgroundColor: "white",
              marginTop: 5,
              borderRadius: 5,
              width: 300,
              paddingHorizontal: 10,
            }}
            key={player.key}
          >
            <Text
              style={{
                color: "black",
                textAlign: "left",
                fontSize: 20,
                backgroundColor: "white",
                marginTop: 15,
                borderRadius: 5,
                fontFamily: "nexaRust-Slab",
              }}
            >
              {player.name}{" "}
            </Text>
            <Text
              style={{
                color: "black",
                textAlign: "center",
                fontSize: 20,
                marginTop: 15,
                borderRadius: 5,
                marginLeft: 0,
                fontFamily: "nexaRust-Slab",
              }}
            >
              {player.score}
            </Text>
          </View>
        );
      })}
      <TouchableOpacity>
        <Text
          style={{
            color: "white",
            fontFamily: "nexaRust-Slab",
            textAlign: "center",
            fontSize: 18,
            padding: 5,
            marginTop: 40,
            backgroundColor: "green",
            borderRadius: 5,
          }}
        >
          Continuar Jugando
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={gameContext.setScreenToHomeScreen}>
        <Text
          style={{
            color: "white",
            fontFamily: "nexaRust-Slab",
            textAlign: "center",
            fontSize: 18,
            padding: 5,
            marginTop: 50,
            backgroundColor: Colors.comidaBg,
            borderRadius: 5,
          }}
        >
          Home
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={gameContext.resetGame}>
        <Text
          style={{
            color: "white",
            fontFamily: "nexaRust-Slab",
            textAlign: "center",
            fontSize: 18,
            padding: 5,
            marginTop: 10,
            backgroundColor: Colors.delete,
            borderRadius: 5,
          }}
        >
          Reset
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResultsScreen;
