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

const LiarOptions = (props) => {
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
    if (initialTime > 0) {
      setTimeout(() => {
        // console.log("startTime, ", initialTime);
        setInitialTime(initialTime - 1);
      }, 1000);
    }

    if (initialTime === 0) {
      setStartTimer(false);
      setInitialTime("");
      setShowFinalSecret(true);
    }

    if (
      gameContext.category === "animales" ||
      gameContext.category === "animals"
    ) {
      let filteredArr;
      let randomAnswer;
      if (gameContext.language === "english") {
        filteredArr = animalesAnswers.filter(
          (answer) => answer.language.english !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .english;
      } else {
        filteredArr = animalesAnswers.filter(
          (answer) => answer.language.spanish !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .spanish;
      }

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }

    if (gameContext.category === "comida" || gameContext.category === "food") {
      let filteredArr;
      let randomAnswer;
      if (gameContext.language === "english") {
        filteredArr = comidaAnswers.filter(
          (answer) => answer.language.english !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .english;
      } else {
        filteredArr = comidaAnswers.filter(
          (answer) => answer.language.spanish !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .spanish;
      }

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
        shuffleArray(possibleAnswers);
      }
    }

    if (
      gameContext.category === "deportes" ||
      gameContext.category === "sports"
    ) {
      let filteredArr;
      let randomAnswer;
      if (gameContext.language === "english") {
        filteredArr = deportesAnswers.filter(
          (answer) => answer.language.english !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .english;
      } else {
        filteredArr = deportesAnswers.filter(
          (answer) => answer.language.spanish !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .spanish;
      }

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }
    if (
      gameContext.category === "frutas" ||
      gameContext.category === "fruits"
    ) {
      let filteredArr;
      let randomAnswer;
      if (gameContext.language === "english") {
        filteredArr = frutasAnswers.filter(
          (answer) => answer.language.english !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .english;
      } else {
        filteredArr = frutasAnswers.filter(
          (answer) => answer.language.spanish !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .spanish;
      }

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

    if (
      gameContext.category === "ropa" ||
      gameContext.category === "clothing"
    ) {
      let filteredArr;
      let randomAnswer;
      if (gameContext.language === "english") {
        filteredArr = ropaAnswers.filter(
          (answer) => answer.language.english !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .english;
      } else {
        filteredArr = ropaAnswers.filter(
          (answer) => answer.language.spanish !== gameContext.hiddenTrue
        );
        randomAnswer =
          filteredArr[Math.floor(Math.random() * filteredArr.length)].language
            .spanish;
      }

      if (possibleAnswers.length < 5) {
        const checkForDuplicates = possibleAnswers.filter(
          (answer) => answer !== randomAnswer
        );
        setPossibleAnswers([...checkForDuplicates, randomAnswer]);
      }
    }
  }, [possibleAnswers, initialTime, startTimer]);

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
    <ScrollView contentContainerStyle={{ marginBottom: 10 }}>
      {!liarChoosing ? (
        <ScrollView>
          <Text style={{ ...styles.title, color: "white", marginBottom: 15 }}>
            {gameContext.liar.name}
          </Text>
          <Text style={styles.title}>
            {gameContext.language === "english"
              ? "What do you think it was?"
              : "Que crees que era?"}
          </Text>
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
                  {gameContext.language === "english"
                    ? "Do you choose\n"
                    : "Escoges "}
                  {chosenAnswer + "?"}
                </Text>
                <TouchableOpacity onPress={checkLiarAnswer}>
                  <Text style={styles.confirmBtn}>
                    {gameContext.language === "english"
                      ? "Confirm"
                      : "Confirmar"}
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            ) : null}
          </ScrollView>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.trueRevealedContainer}>
          {screenResults ? (
            <ScreenResults
              goToHomeScreen={props.goToHomeScreen}
              goToSetupGameScreen={props.goToSetupGameScreen}
            />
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
                    {gameContext.language === "english"
                      ? "And the secret\nwas..."
                      : "Y en realidad es..."}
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
                  <Text
                    style={{
                      ...styles.chosenAnswer,
                      fontSize: 32,
                      backgroundColor: "white",
                    }}
                  >
                    {gameContext.hiddenTrue}
                  </Text>
                  <TouchableOpacity onPress={() => setScreenResults(true)}>
                    <Text style={{ ...styles.confirmBtn, marginTop: 10 }}>
                      {gameContext.language === "english"
                        ? "See Scoreboard"
                        : "Ver Puntuacion"}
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
                    {gameContext.liar.name}
                    {gameContext.language === "english"
                      ? " thinks the\nsecret is..."
                      : " cree que es..."}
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
    fontSize: 27,
    fontFamily: "Abstract-Groovy",
  },
  confirmContainer: {
    marginTop: 20,
    backgroundColor: Colors.fog,
    padding: 5,
    borderRadius: 5,
    borderColor: "white",
    borderWidth: 3,
    // alignItems: "center",
  },
  answers: {
    color: "black",
    textAlign: "center",
    fontSize: 27,
    backgroundColor: "white",
    marginTop: 15,
    borderRadius: 5,
    fontFamily: "Abstract-Groovy",
    // width: 300,
  },
  chosenAnswer: {
    color: "black",
    textAlign: "center",
    fontSize: 27,
    backgroundColor: Colors.warning,
    marginTop: 15,
    borderRadius: 5,
    fontFamily: "Abstract-Groovy",
    borderColor: "black",
    borderWidth: 2,
    padding: 5,
    marginVertical: 20,
  },
  confirmBtn: {
    color: "black",
    textAlign: "center",
    fontSize: 30,
    backgroundColor: Colors.limeGreen,
    marginTop: 5,
    borderRadius: 5,
    fontFamily: "Abstract-Groovy",
    borderColor: "black",
    borderWidth: 1,
    // paddingHorizontal: 2,
  },
  trueRevealedContainer: {
    // marginTop: 20,
    paddingVertical: 20,
  },
  image: {
    alignSelf: "center",
    marginVertical: 20,
  },
  timer: {
    fontSize: 140,
    color: "black",
    width: 150,
    borderRadius: 5,
    alignSelf: "center",
    textAlign: "center",
    fontFamily: "Abstract-Groovy",
    backgroundColor: "white",
    marginTop: 20,
  },
});

export default LiarOptions;
