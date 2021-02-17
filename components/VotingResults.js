import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import Colors from "../constants/colors";
import { GameContext } from "../context/PlayerContext";
import LiarOptions from "../components/LiarOptions";

const VotingResults = (props) => {
  const gameContext = useContext(GameContext);
  const [mostVoted, setMostVoted] = useState("");
  const [showAnswerOptions, setShowAnswerOptions] = useState(false);
  const [showLiar, setShowLiar] = useState(false);
  const [showLiarOptions, setShowLiarOptions] = useState(false);
  const [showVoteResults, setShowVoteResults] = useState(false);

  const [initialTime, setInitialTime] = useState("");
  const [startTimer, setStartTimer] = useState(false);

  useEffect(() => {
    findTheMostVotedPlayer();

    if (initialTime > 0) {
      setTimeout(() => {
        // console.log("startTime, ", initialTime);
        setInitialTime(initialTime - 1);
      }, 1000);
    }

    if (initialTime === 0 && startTimer) {
      setStartTimer(false);
      setInitialTime("");
      setShowLiar(true);
    }

    // console.log(gameContext.players);
  }, [mostVoted, initialTime, startTimer]);

  const findTheMostVotedPlayer = () => {
    setMostVoted(
      gameContext.players.reduce((prev, current) => {
        return prev.votesReceived > current.votesReceived
          ? prev
          : prev.votesReceived === current.votesReceived
          ? gameContext.language === "english"
            ? "It's a tie"
            : "Es un empate"
          : current;
      })
    );
  };

  const showAnswerOptionsHandler = () => {
    setInitialTime(5);
    setStartTimer(true);
    setShowAnswerOptions(true);
  };

  const showVoteResultsHandler = () => {
    setShowVoteResults(true);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {!showVoteResults ? (
        <View style={{ marginTop: 60 }}>
          <TouchableOpacity onPress={showVoteResultsHandler}>
            <View style={styles.nextBtnContainer}>
              <Text
                style={{
                  color: "black",
                  fontSize: 20,
                  padding: 5,
                  textAlign: "center",
                  fontFamily: "nexaRust-Handmade",
                }}
              >
                {gameContext.language === "english"
                  ? "See Results"
                  : "Ver Resultados"}
              </Text>
            </View>
          </TouchableOpacity>
          <Image
            style={{
              width: 250,
              height: 220,
              marginTop: 20,
              alignSelf: "center",
            }}
            source={require("../assets/emoticonScared.png")}
            resizeMode="cover"
          />
        </View>
      ) : (
        <View>
          {showLiarOptions ? (
            <LiarOptions
              goToHomeScreen={props.goToHomeScreen}
              goToSetupGameScreen={props.goToSetupGameScreen}
            />
          ) : (
            <View>
              {showAnswerOptions ? (
                <View style={{ marginTop: 40 }}>
                  <Text style={styles.title}>
                    {gameContext.language === "english"
                      ? "But the real Impostor is..."
                      : "Pero realmente el Impostor es..."}
                  </Text>
                  {showLiar ? (
                    <View>
                      <Text style={styles.subtitle}>
                        {gameContext.liar.name}
                      </Text>
                      <Image
                        style={{
                          width: 250,
                          height: 220,
                          marginBottom: 20,
                          alignSelf: "center",
                        }}
                        source={require("../assets/emoticonHappy.png")}
                        resizeMode="cover"
                      />
                      <TouchableOpacity
                        onPress={() => setShowLiarOptions(true)}
                      >
                        <View style={styles.nextBtnContainer}>
                          <Text
                            style={{
                              color: "black",
                              fontSize: 20,
                              padding: 5,
                              textAlign: "center",
                              fontFamily: "Abstract-Groovy",
                            }}
                          >
                            {gameContext.language === "english"
                              ? "Continue if you are "
                              : " Continuar si eres "}
                            {gameContext.liar.name}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <Text style={styles.timer}>{initialTime}</Text>
                  )}
                </View>
              ) : (
                <View>
                  <Text style={styles.title}>
                    {gameContext.language === "english"
                      ? "The majority voted for"
                      : "La moyoría votó por"}
                  </Text>
                  <Text style={styles.subtitle}>
                    {typeof mostVoted === "object" ? mostVoted.name : mostVoted}
                  </Text>
                  <Image
                    style={{
                      width: 250,
                      height: 220,
                      marginBottom: 20,
                      alignSelf: "center",
                    }}
                    source={require("../assets/emoticonHope.png")}
                    resizeMode="cover"
                  />
                  <TouchableOpacity onPress={showAnswerOptionsHandler}>
                    <View style={styles.nextBtnContainer}>
                      <Text
                        style={{
                          color: "black",
                          fontSize: 31,
                          padding: 5,
                          textAlign: "center",
                          fontFamily: "Abstract-Groovy",
                        }}
                      >
                        {gameContext.language === "english"
                          ? "Continue"
                          : "Continuar"}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    justifyContent: "center",
    marginBottom: 20,
    // width: 400,
  },
  title: {
    fontSize: 26,
    color: "yellow",
    textAlign: "center",
    fontFamily: "nexaRust-Handmade",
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
  subtitle: {
    paddingHorizontal: 5,
    fontSize: 39,
    color: Colors.primary2,
    backgroundColor: "white",
    marginVertical: 20,
    borderRadius: 5,
    textAlign: "center",
    fontFamily: "Abstract-Groovy",
  },
  nextBtnContainer: {
    backgroundColor: Colors.limeGreen,
    borderRadius: 5,
    marginVertical: 15,
    alignSelf: "center",
    width: 250,
    borderColor: Colors.fog,
    borderWidth: 4,
  },
});

export default VotingResults;
