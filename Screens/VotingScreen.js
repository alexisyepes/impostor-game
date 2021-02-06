import React, { useContext, useState, useEffect } from "react";
import {
  View,
  ScrollView,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import { Entypo } from "@expo/vector-icons";
import VotingResults from "../components/VotingResults";

const VotingScreen = () => {
  const gameContext = useContext(GameContext);
  const [voter, setVoter] = useState("");
  const [showAllPlayers, setShowAllPlayers] = useState(false);
  const [votedFor, setVotedFor] = useState(false);
  const [updateComponent, setUpdateComponent] = useState(0);
  const [errVoter, setErrVoter] = useState("");
  const [results, setResults] = useState(false);

  useEffect(() => {
    findVoterRandomly();

    // console.log(gameContext.players);

    // return () => {};
  }, [gameContext.players, updateComponent]);

  const findVoterRandomly = () => {
    const votersArr = gameContext.players.filter((player) => !player.voted);
    if (votersArr.length === 0) {
      return setResults(true);
    }
    const randomVoter = votersArr[Math.floor(Math.random() * votersArr.length)];
    setVoter(randomVoter);
  };

  const setVoteConfiguration = () => {
    if (voter.key === votedFor.key) {
      return setErrVoter("No puedes votar por tí");
    } else {
      setVotedFor("");
      // setShowAllPlayers(false);
      let voterToUpdate = gameContext.players.find(
        (player) => player.key === voter.key
      );
      let votedForToUpdate = gameContext.players.find(
        (player) => player.key === votedFor.key
      );
      voterToUpdate.voted = true;

      votedForToUpdate.votesReceived = votedForToUpdate.votesReceived + 1;

      if (votedFor.isLiar) {
        voterToUpdate.score = 25;
        // voterToUpdate.totalScore = 25;
        let findLiar = gameContext.players.find((player) => player.isLiar);
        findLiar.score = findLiar.score - 25;
        // findLiar.totalScore = findLiar.totalScore - 25;
      }

      // console.log(gameContext.players);
      findVoterRandomly();
      useForceUpdate();
    }
  };

  const useForceUpdate = () => {
    setUpdateComponent(updateComponent + 1);
    setShowAllPlayers(false);
    setErrVoter("");
  };

  return (
    <ScrollView contentContainerStyle={styles.votingContainer}>
      {results ? (
        <VotingResults />
      ) : (
        <View>
          <Text style={styles.votingTitle}>VOTACIONES</Text>
          <View
            style={{
              borderBottomColor: "white",
              borderBottomWidth: 1,
            }}
          />
          {showAllPlayers ? (
            <ScrollView contentContainerStyle={styles.allPlayersContainer}>
              <Text
                style={{
                  color: "yellow",
                  textAlign: "center",
                  marginTop: 10,
                  fontFamily: "nexaRust-Slab",
                  fontSize: 20,
                }}
              >
                Eres {voter.name}
              </Text>
              <Text
                style={{
                  color: "white",
                  textAlign: "center",
                  marginTop: 10,
                  fontFamily: "nexaRust-Handmade",
                  fontSize: 18,
                }}
              >
                Por quien votas?
              </Text>
              {gameContext.players.map((player) => {
                return (
                  <TouchableOpacity
                    onPress={() => setVotedFor(player)}
                    style={styles.namesChoicesContainer}
                    key={player.key}
                  >
                    <Text style={styles.votingNamesChoices}>
                      {player.name.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              {votedFor ? (
                <View>
                  <View style={{ alignItems: "center", marginVertical: 20 }}>
                    <Text
                      style={{
                        color: Colors.warning,
                        fontSize: 26,
                        fontFamily: "nexaRust-Sans",
                      }}
                    >
                      Mi voto es por
                    </Text>
                    <Text
                      style={{
                        color: Colors.limeGreen,
                        fontSize: 35,
                        fontFamily: "nexaRust-Slab",
                        // borderColor: "white",
                        paddingHorizontal: 10,
                        borderRadius: 5,
                        borderColor: "white",
                        borderWidth: 1,
                      }}
                    >
                      {votedFor.name}
                    </Text>
                  </View>
                  <Text style={styles.error}>{errVoter}</Text>
                  <TouchableOpacity onPress={setVoteConfiguration}>
                    <View style={styles.confirmBtn}>
                      <Text
                        style={{
                          color: "black",
                          fontSize: 20,
                          // fontWeight: "bold",
                          padding: 5,
                          textAlign: "center",
                          fontFamily: "nexaRust-Slab",
                        }}
                      >
                        Click para confirmar
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              ) : null}
            </ScrollView>
          ) : (
            <View style={styles.playerContainer}>
              <Text style={styles.votingText}>Haz click en el</Text>
              <Text style={styles.votingText}>botón verde si eres</Text>
              <Text style={styles.names}> {voter.name}</Text>
              <View style={{ alignItems: "center" }}>
                <Entypo
                  name="arrow-bold-down"
                  size={42}
                  color={Colors.warning}
                />
              </View>
              <TouchableOpacity onPress={() => setShowAllPlayers(true)}>
                <View style={styles.nextBtnContainer}>
                  <Text
                    style={{
                      color: "black",
                      fontSize: 24,
                      // padding: 5,
                      textAlign: "center",
                      fontFamily: "nexaRust-Slab",
                    }}
                  >
                    Soy
                  </Text>
                  <Text
                    style={{
                      color: "black",
                      fontSize: 24,
                      // padding: 5,
                      textAlign: "center",
                      fontFamily: "nexaRust-Slab",
                    }}
                  >
                    {voter.name}
                  </Text>
                </View>
              </TouchableOpacity>
              <Image
                style={{
                  width: 125,
                  height: 120,
                  marginTop: 20,
                  alignSelf: "center",
                }}
                source={require("../assets/emoticonHappy.png")}
                resizeMode="cover"
              />
            </View>
          )}
        </View>
      )}
      {/* <Button title="RESET" onPress={gameContext.resetGame} /> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  votingContainer: {
    backgroundColor: "black",
    flex: 1,
    padding: 5,
    // justifyContent: "center",
    alignContent: "center",
    // width: 400,
    alignSelf: "center",
  },
  playerContainer: {
    padding: 20,
  },
  votingTitle: {
    textAlign: "center",
    color: Colors.warningLighter,
    fontFamily: "nexaRust-Slab",
    fontSize: 30,
  },
  votingText: {
    color: "yellow",
    fontFamily: "nexaRust-Sans",
    fontSize: 18,
    textAlign: "center",
  },
  names: {
    fontFamily: "nexaRust-Sans",
    fontSize: 40,
    color: "white",
    borderRadius: 5,
    textAlign: "center",
    marginVertical: 15,
    backgroundColor: Colors.primary2,
  },
  nextBtnContainer: {
    backgroundColor: Colors.limeGreen,
    borderRadius: 5,
    marginVertical: 15,
    alignSelf: "center",
    width: 150,
  },
  confirmBtn: {
    backgroundColor: Colors.limeGreen,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "yellow",
  },
  namesChoicesContainer: {
    marginTop: 10,
    alignSelf: "center",
  },
  votingNamesChoices: {
    color: "white",
    fontFamily: "nexaRust-Sans",
    fontSize: 20,
    backgroundColor: Colors.primary2,
    width: 200,
    borderRadius: 5,
    textAlign: "center",
  },
  allPlayersContainer: {
    paddingBottom: 20,
  },
  error: {
    color: Colors.warning,
    fontSize: 20,
    textAlign: "center",
    marginVertical: 10,
    fontFamily: "nexaRust-Handmade",
  },
});

export default VotingScreen;
