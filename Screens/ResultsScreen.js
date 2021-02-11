import React, { useContext, useState, useEffect } from "react";
import { View, ScrollView, Text, TouchableOpacity } from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import { AntDesign } from "@expo/vector-icons";

const ResultsScreen = (props) => {
  const gameContext = useContext(GameContext);
  const [players, setPlayers] = useState(
    gameContext.players.sort((a, b) => {
      return b.totalScore - a.totalScore;
    })
  );
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    gameContext.setPlayers(
      gameContext.players.map(({ totalScore, score, ...rest }) => ({
        ...rest,
        totalScore: score + totalScore,
      }))
    );

    let theLiarArr = players.filter(
      (player) => player.hasBeenLiarThisManyTimes < 2
    );

    return () => {
      if (gameOver) {
        console.log("Game Over!");
        return resetGame();
      }
      console.log("cleanup");
      // console.log(theLiarArr.length);
      gameContext.setPlayers(
        players.map(
          ({
            hasAsked,
            hasSeenSecret,
            score,
            showSecret,
            voted,
            votesReceived,
            wasAsked,
            isLiar,
            hasBeenLiarThisManyTimes,
            ...rest
          }) => ({
            ...rest,
            isLiar: false,
            hasAsked: false,
            hasSeenSecret: false,
            score: 0,
            showSecret: false,
            voted: false,
            votesReceived: 0,
            wasAsked: false,
            hasBeenLiarThisManyTimes:
              theLiarArr.length === 0 ? 0 : hasBeenLiarThisManyTimes,
          })
        )
      );
    };
  }, [gameOver]);

  const resetGame = () => {
    setGameOver(true);
    gameContext.resetGame();
    props.goToHomeScreen();
  };

  const playAgain = () => {
    gameContext.playAgain();
    props.goToSetupGameScreen();
  };

  const goHomeAndKeepData = () => {
    gameContext.setScreenToHomeScreen();
    props.goToHomeScreen();
  };

  return (
    <ScrollView contentContainerStyle={{ marginVertical: 10 }}>
      <Text
        style={{
          color: "yellow",
          fontSize: 24,
          fontFamily: "Abstract-Groovy",
          textAlign: "center",
        }}
      >
        {gameContext.language === "english"
          ? "Scoreboard"
          : "Tabla de Resultados"}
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
                fontSize: 24,
                backgroundColor: "white",
                marginTop: 15,
                borderRadius: 5,
                fontFamily: "Abstract-Groovy",
              }}
            >
              {player.name}{" "}
            </Text>
            <Text
              style={{
                color: "black",
                textAlign: "center",
                fontSize: 24,
                marginTop: 15,
                borderRadius: 5,
                marginLeft: 0,
                fontFamily: "Abstract-Groovy",
              }}
            >
              {player.totalScore}
            </Text>
          </View>
        );
      })}
      <TouchableOpacity onPress={playAgain}>
        <Text
          style={{
            color: "black",
            fontFamily: "Abstract-Groovy",
            textAlign: "center",
            fontSize: 22,
            padding: 5,
            marginTop: 40,
            backgroundColor: Colors.limeGreen,
            borderRadius: 5,
          }}
        >
          {gameContext.language === "english"
            ? "Continue playing"
            : "Continuar Jugando"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={goHomeAndKeepData}>
        <Text
          style={{
            color: "white",
            fontFamily: "Abstract-Groovy",
            textAlign: "center",
            fontSize: 22,
            marginTop: 40,
            padding: 5,
            backgroundColor: Colors.comidaBg,
            borderRadius: 5,
          }}
        >
          <AntDesign name="home" size={30} color="white" />
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={resetGame}>
        <Text
          style={{
            color: "white",
            fontFamily: "Abstract-Groovy",
            textAlign: "center",
            fontSize: 22,
            padding: 5,
            marginTop: 10,
            backgroundColor: Colors.delete,
            borderRadius: 5,
          }}
        >
          {gameContext.language === "english"
            ? "Reset Game"
            : "Reiniciar Juego"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ResultsScreen;
