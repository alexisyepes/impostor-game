import React, { useContext, useState, useEffect } from "react";
import { View, ScrollView, Text, Image, TouchableOpacity } from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import { Entypo, Feather } from "@expo/vector-icons";
import VotingResults from "../components/VotingResults";
import styles from "../styles/votingScreen";
import {
  ScrollIntoView, // enhanced View container
  wrapScrollView, // simple wrapper, no config
} from "react-native-scroll-into-view";

const CustomScrollView = wrapScrollView(ScrollView);

const options = {
  align: "bottom",
  animated: true,
  immediate: false,
  insets: {
    top: 0,
    bottom: 0,
  },
};

const VotingScreen = (props) => {
  const gameContext = useContext(GameContext);
  const [voter, setVoter] = useState("");
  const [showAllPlayers, setShowAllPlayers] = useState(false);
  const [votedFor, setVotedFor] = useState(false);
  const [updateComponent, setUpdateComponent] = useState(0);
  const [errVoter, setErrVoter] = useState("");
  const [results, setResults] = useState(false);

  useEffect(() => {
    findVoterRandomly();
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
      let voterToUpdate = gameContext.players.find(
        (player) => player.key === voter.key
      );
      let votedForToUpdate = gameContext.players.find(
        (player) => player.key === votedFor.key
      );
      voterToUpdate.voted = true;
      votedForToUpdate.votesReceived = votedForToUpdate.votesReceived + 1;

      if (votedFor.isLiar) {
        voterToUpdate.score = voterToUpdate.score + 25;
        voterToUpdate.totalScore = voterToUpdate.totalScore + 25;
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
      <CustomScrollView
        // Can provide default options (overrideable)
        scrollIntoViewOptions={options}
      >
        {results ? (
          <VotingResults
            goToHomeScreen={() =>
              props.navigation.navigate({ routeName: "Home" })
            }
            goToSetupGameScreen={() =>
              props.navigation.navigate({ routeName: "Setup" })
            }
          />
        ) : (
          <ScrollView contentContainerStyle={{ paddingVertical: 20 }}>
            <Text style={styles.votingTitle}>
              {gameContext.language === "english"
                ? "VOTING TIME"
                : "VOTACIONES"}
            </Text>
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
                    marginTop: 20,
                    fontFamily: "Abstract-Groovy",
                    fontSize: 26,
                  }}
                >
                  {gameContext.language === "english" ? "You are " : "Eres "}
                  {voter.name}
                </Text>
                <Text
                  style={{
                    color: "white",
                    textAlign: "center",
                    marginTop: 10,
                    fontFamily: "nexaRust-Handmade",
                    fontSize: 22,
                  }}
                >
                  {gameContext.language === "english"
                    ? "Who do you think \nthe Impostor is?"
                    : "Quien crees que \nes el Impostor?"}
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
                  <ScrollView contentContainerStyle={{ paddingVertical: 20 }}>
                    <ScrollView
                      contentContainerStyle={{
                        alignItems: "center",
                        marginVertical: 20,
                      }}
                    >
                      <Text
                        style={{
                          color: Colors.warning,
                          fontSize: 32,
                          fontFamily: "Abstract-Groovy",
                        }}
                      >
                        {gameContext.language === "english"
                          ? "I vote for"
                          : "Mi voto es por"}
                      </Text>
                      <View style={{ alignItems: "center" }}>
                        <Entypo
                          name="arrow-bold-down"
                          size={32}
                          color={Colors.lightBlue}
                        />
                      </View>
                      <Text
                        style={{
                          color: Colors.limeGreen,
                          fontSize: 40,
                          fontFamily: "Abstract-Groovy",
                          // borderColor: "white",
                          marginTop: 10,
                          padding: 10,
                          borderRadius: 5,
                          borderColor: "white",
                          borderWidth: 1,
                        }}
                      >
                        {votedFor.name}
                      </Text>
                    </ScrollView>
                    <Text style={styles.error}>{errVoter}</Text>
                    <ScrollIntoView>
                      <TouchableOpacity onPress={setVoteConfiguration}>
                        <View style={styles.confirmBtn}>
                          <Text
                            style={{
                              color: "black",
                              fontSize: 25,
                              // fontWeight: "bold",
                              padding: 5,
                              textAlign: "center",
                              fontFamily: "Abstract-Groovy",
                            }}
                          >
                            {gameContext.language === "english"
                              ? "Confirm vote"
                              : "Confirmar voto"}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </ScrollIntoView>
                  </ScrollView>
                ) : null}
              </ScrollView>
            ) : (
              <View style={styles.playerContainer}>
                <Text style={styles.votingText}>
                  {gameContext.language === "english"
                    ? "Touch the green"
                    : "Toca el boton"}
                </Text>
                <Text style={styles.votingText}>
                  {gameContext.language === "english"
                    ? "button if you are"
                    : "verde si tu eres"}
                </Text>
                <Text style={styles.names}>{voter.name}</Text>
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
                        fontSize: 30,
                        // padding: 5,
                        textAlign: "center",
                        fontFamily: "Abstract-Groovy",
                      }}
                    >
                      {gameContext.language === "english" ? "I'm" : "Soy"}
                    </Text>
                    <Text
                      style={{
                        color: "black",
                        fontSize: 30,
                        textAlign: "center",
                        fontFamily: "Abstract-Groovy",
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
          </ScrollView>
        )}
      </CustomScrollView>
    </ScrollView>
  );
};

export default VotingScreen;
