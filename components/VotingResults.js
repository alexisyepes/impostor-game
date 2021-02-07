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

const VotingResults = () => {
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
      console.log("done");
      setStartTimer(false);
      setInitialTime("");
      setShowLiar(true);
    }

    console.log(gameContext.players);
  }, [mostVoted, initialTime, startTimer, showAnswerOptions]);

  const findTheMostVotedPlayer = () => {
    setMostVoted(
      gameContext.players.reduce((prev, current) => {
        return prev.votesReceived > current.votesReceived
          ? prev
          : prev.votesReceived === current.votesReceived
          ? "Es un empate"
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
        <View>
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
                Ver Resultados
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
            <LiarOptions />
          ) : (
            <View>
              {showAnswerOptions ? (
                <View>
                  <Text style={styles.title}>
                    Pero realmente el Impostor es...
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
                              fontFamily: "nexaRust-Handmade",
                            }}
                          >
                            Continuar si eres {gameContext.liar.name}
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
                  <Text style={styles.title}>La mayoría votó por</Text>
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
                          fontSize: 24,
                          padding: 5,
                          textAlign: "center",
                          fontFamily: "nexaRust-Slab",
                        }}
                      >
                        Continuar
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
    marginTop: 60,
    justifyContent: "center",
    marginBottom: 20,
    // width: 400,
  },
  title: {
    fontSize: 24,
    color: "yellow",
    textAlign: "center",
    fontFamily: "nexaRust-Slab",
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
  subtitle: {
    fontSize: 24,
    color: Colors.primary2,
    backgroundColor: "white",
    marginVertical: 20,
    borderRadius: 5,
    textAlign: "center",
    fontFamily: "nexaRust-Slab",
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
