import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { GameContext } from "../context/PlayerContext";
import animalesAnswers from "../constants/answers/animales";
import comidaAnswers from "../constants/answers/comida";
import deportesAnswers from "../constants/answers/deportes";
import frutasAnswers from "../constants/answers/frutas";
import lugaresAnswers from "../constants/answers/lugares";
import ropaAnswers from "../constants/answers/ropa";
import Colors from "../constants/colors";
import ScreenResults from "../Screens/ResultsScreen";

const LiarOptions = () => {
  const gameContext = useContext(GameContext);
  const [possibleAnswers, setPossibleAnswers] = useState([
    gameContext.hiddenTrue,
  ]);
  const [chosenAnswer, setChosenAnswer] = useState("");
  const [liarChoosing, setLiarChoosing] = useState(false);
  const [showFinalSecret, setShowFinalSecret] = useState(false);
  const [screenResults, setScreenResults] = useState(false);
  const [initialTime, setInitialTime] = useState("");
  const [startTimer, setStartTimer] = useState(false);

  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  };

  useEffect(() => {
    shuffleArray(possibleAnswers);

    if (initialTime > 0) {
      setTimeout(() => {
        console.log("startTime, ", initialTime);
        setInitialTime(initialTime - 1);
      }, 1000);
    }

    if (initialTime === 0) {
      setStartTimer(false);
      setInitialTime("");
      setShowFinalSecret(true);
    }

    if (gameContext.category === "animales") {
      const filteredArr = animalesAnswers.filter(
        (answer) => answer !== gameContext.hiddenTrue
      );
      const randomAnswer =
        filteredArr[Math.floor(Math.random() * filteredArr.length)];

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }
    if (gameContext.category === "comida") {
      const filteredArr = comidaAnswers.filter(
        (answer) => answer !== gameContext.hiddenTrue
      );
      const randomAnswer =
        filteredArr[Math.floor(Math.random() * filteredArr.length)];

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }
    if (gameContext.category === "frutas") {
      const filteredArr = frutasAnswers.filter(
        (answer) => answer !== gameContext.hiddenTrue
      );
      const randomAnswer =
        filteredArr[Math.floor(Math.random() * filteredArr.length)];

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }
    if (gameContext.category === "deportes") {
      const filteredArr = deportesAnswers.filter(
        (answer) => answer !== gameContext.hiddenTrue
      );
      const randomAnswer =
        filteredArr[Math.floor(Math.random() * filteredArr.length)];

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }

    if (gameContext.category === "países") {
      const filteredArr = lugaresAnswers.filter(
        (answer) => answer !== gameContext.hiddenTrue
      );
      const randomAnswer =
        filteredArr[Math.floor(Math.random() * filteredArr.length)];

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }
    if (gameContext.category === "ropa") {
      const filteredArr = ropaAnswers.filter(
        (answer) => answer !== gameContext.hiddenTrue
      );
      const randomAnswer =
        filteredArr[Math.floor(Math.random() * filteredArr.length)];

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }
  }, [possibleAnswers, initialTime, startTimer, liarChoosing]);

  const checkLiarAnswer = () => {
    setLiarChoosing(true);
    setInitialTime(5);
    setStartTimer(true);
    let findLiar = gameContext.players.find((player) => player.isLiar);
    if (chosenAnswer === gameContext.hiddenTrue) {
      findLiar.score = findLiar.score + 50;
      findLiar.totalScore = findLiar.totalScore + 50;
    } else {
      findLiar.score = findLiar.score;
      findLiar.totalScore = findLiar.totalScore;
    }
  };

  return (
    <ScrollView contentContainerStyle={{ width: 300, marginBottom: 10 }}>
      {!liarChoosing ? (
        <ScrollView>
          <Text style={styles.title}>{gameContext.liar.name}</Text>
          <Text style={styles.title}>Qué crees que era?</Text>
          <ScrollView contentContainerStyle={{ marginBottom: 30 }}>
            {possibleAnswers.map((answer, index) => {
              return (
                <TouchableOpacity
                  onPress={() => setChosenAnswer(answer)}
                  key={index}
                >
                  <Text style={styles.answers}>{answer}</Text>
                </TouchableOpacity>
              );
            })}
            {chosenAnswer ? (
              <ScrollView contentContainerStyle={styles.confirmContainer}>
                <Text style={styles.chosenAnswer}>
                  {"Escoges " + chosenAnswer + "?"}
                </Text>
                <TouchableOpacity onPress={checkLiarAnswer}>
                  <Text style={styles.confirmBtn}>Confirmar</Text>
                </TouchableOpacity>
              </ScrollView>
            ) : null}
          </ScrollView>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.trueRevealedContainer}>
          {screenResults ? (
            <View>
              <ScreenResults />
            </View>
          ) : (
            <View>
              {showFinalSecret ? (
                <View>
                  <Text
                    style={{
                      ...styles.chosenAnswer,
                      backgroundColor: "white",
                      color: Colors.primary2,
                    }}
                  >
                    Y en realidad es...
                  </Text>
                  <Image
                    style={{
                      ...styles.image,
                      width: 200,
                      height: 125,
                    }}
                    source={require("../assets/emoticonFinal.png")}
                    resizeMode="cover"
                  />
                  <Text style={styles.chosenAnswer}>
                    {gameContext.hiddenTrue}
                  </Text>
                  <TouchableOpacity onPress={() => setScreenResults(true)}>
                    <Text style={{ ...styles.confirmBtn, marginTop: 10 }}>
                      Ver Puntuación
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View>
                  <Text
                    style={{
                      ...styles.chosenAnswer,
                      backgroundColor: Colors.limeGreen,
                      color: "black",
                    }}
                  >
                    {gameContext.liar.name} cree que es...
                  </Text>
                  <Text style={styles.chosenAnswer}>{chosenAnswer}</Text>
                  <Text style={styles.timer}>{initialTime}</Text>
                </View>
              )}
            </View>
          )}
        </ScrollView>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  title: {
    color: "yellow",
    textAlign: "center",
    fontSize: 22,
    fontFamily: "nexaRust-Slab",
  },
  confirmContainer: {
    marginTop: 20,
    backgroundColor: Colors.fog,
    padding: 5,
    borderRadius: 5,
    borderColor: "white",
    borderWidth: 3,
    alignItems: "center",
  },
  answers: {
    color: "black",
    textAlign: "center",
    fontSize: 22,
    backgroundColor: "white",
    marginTop: 15,
    borderRadius: 5,
    fontFamily: "nexaRust-Slab",
    width: 300,
  },
  chosenAnswer: {
    color: "black",
    textAlign: "center",
    fontSize: 22,
    backgroundColor: "yellow",
    marginTop: 15,
    borderRadius: 5,
    fontFamily: "nexaRust-Slab",
    borderColor: "black",
    borderWidth: 1,
    paddingHorizontal: 2,
    marginVertical: 20,
  },
  confirmBtn: {
    color: "black",
    textAlign: "center",
    fontSize: 24,
    backgroundColor: Colors.limeGreen,
    marginTop: 15,
    borderRadius: 5,
    fontFamily: "nexaRust-Slab",
    borderColor: "black",
    borderWidth: 1,
    paddingHorizontal: 2,
  },
  trueRevealedContainer: {
    marginTop: 20,
    paddingVertical: 20,
  },
  image: {
    alignSelf: "center",
    marginVertical: 20,
  },
  timer: {
    fontSize: 100,
    color: "black",
    width: 150,
    borderRadius: 5,
    alignSelf: "center",
    textAlign: "center",
    fontFamily: "nexaRust-Slab",
    backgroundColor: "white",
    marginTop: 20,
  },
});

export default LiarOptions;
