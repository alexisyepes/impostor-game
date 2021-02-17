import React, { useState, useEffect, useReducer, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  Modal,
  TouchableOpacity,
} from "react-native";
import Colors from "../constants/colors";
import { GameContext } from "../context/PlayerContext";
import QuestionsScreen from "../Screens/QuestionsScreen";
import { Entypo } from "@expo/vector-icons";
import styles from "../styles/gameScreen";

const GameScreen = (props) => {
  const gameContext = useContext(GameContext);
  const [revealHiddenTrue, setRevealHiddenTrue] = useState(false);
  const [playerToSeeSecret, setPlayerToSeeSecret] = useState({});
  const [updateComponent, setUpdateComponent] = useState(0);
  const [showQuestions, setShowQuestions] = useState(false);
  const [modalSecret, setModalSecret] = useState(false);

  useEffect(() => {
    const filteredPlayers = gameContext.players.filter(
      (player) => !player.hasSeenSecret
    );
    if (filteredPlayers.length === 0) {
      return setShowQuestions(true);
    } else {
      findPlayerRandomly();
    }
  }, [gameContext.players, updateComponent]);

  const findPlayerRandomly = () => {
    const filteredPlayers = gameContext.players.filter(
      (player) => !player.hasSeenSecret
    );
    let randomPlayer =
      filteredPlayers[Math.floor(Math.random() * filteredPlayers.length)];
    setPlayerToSeeSecret(randomPlayer);
  };

  const useForceUpdate = () => {
    setUpdateComponent(updateComponent + 1);
  };

  const updatePlayerToChangeSecret = () => {
    let playerToUpdate = gameContext.players.find(
      (player) => player.key === playerToSeeSecret.key
    );

    playerToUpdate.hasSeenSecret = true;
    setModalSecret(false);
    setRevealHiddenTrue(false);

    useForceUpdate();
  };

  const openModal = () => {
    setModalSecret(true);
    setRevealHiddenTrue(true);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {!showQuestions ? (
        <ScrollView>
          <Text style={styles.fontHeading}>
            {gameContext.language === "english"
              ? "Hide this screen"
              : "Oculta la pantalla"}
          </Text>
          {
            <View style={styles.trueContainer} key={playerToSeeSecret.key}>
              <Image
                style={{
                  ...styles.image,
                  width: 185,
                  height: 125,
                }}
                source={require("../assets/emoticonShh.png")}
                resizeMode="cover"
              />
              <Text style={styles.fontHeadingSecond}>
                {gameContext.language === "english"
                  ? "Select the green button if you are"
                  : "Haz click sobre el boton si tu eres"}
              </Text>
              <View style={{ alignItems: "center" }}>
                <Entypo
                  name="arrow-bold-down"
                  size={32}
                  color={Colors.lightBlue}
                />
              </View>
              <Text style={styles.fontHeadingSecondName}>
                {playerToSeeSecret.name}
              </Text>
              <View style={{ marginTop: 10, alignSelf: "center" }}>
                <TouchableOpacity onPress={openModal}>
                  <View style={styles.btnContainerContinue}>
                    <Text
                      style={{
                        color: "black",
                        fontSize: 20,
                        fontWeight: "bold",
                        padding: 5,
                      }}
                    >
                      {gameContext.language === "english"
                        ? "Show secret"
                        : "Mostrar Secreto"}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <Modal
                animationType="fade"
                transparent={true}
                visible={modalSecret}
              >
                {revealHiddenTrue ? (
                  <View style={styles.modalContainer}>
                    <View
                      style={{
                        ...styles.infoModalTextContainer,
                        backgroundColor: Colors.darkBlue,
                      }}
                    >
                      <Text style={styles.categoryTitle}>
                        {gameContext.language === "english"
                          ? "Category\n"
                          : "Categoría\n"}
                        {gameContext.category.toUpperCase()}
                      </Text>
                    </View>
                    <View
                      style={{
                        ...styles.infoModalTextContainer,
                        backgroundColor: Colors.primary2,
                      }}
                    >
                      <Text style={styles.categoryTitle}>
                        {gameContext.language === "english"
                          ? "Player\n"
                          : "Jugador\n"}
                        {playerToSeeSecret.name.toUpperCase()}
                      </Text>
                    </View>
                    <View>
                      {playerToSeeSecret.isLiar ? (
                        <View>
                          <Image
                            style={{
                              alignSelf: "center",
                              width: 105,
                              height: 105,
                            }}
                            source={require("../assets/emoticonShh.png")}
                          />
                          <Text
                            style={{
                              color: "yellow",
                              fontFamily: "Abstract-Groovy",
                              fontSize: 26,
                              width: 300,
                              textAlign: "center",
                              alignSelf: "center",
                            }}
                          >
                            {gameContext.language === "english"
                              ? "You are the Impostor, act as if you know what the secret is!"
                              : "Tu eres el impostor, actua como si supieras!"}
                          </Text>
                        </View>
                      ) : (
                        <View>
                          <Image
                            style={{
                              alignSelf: "center",
                              width: 105,
                              height: 105,
                            }}
                            source={require("../assets/emoticonShh.png")}
                          />
                          <Text
                            style={{
                              color: "white",
                              fontFamily: "Abstract-Groovy",
                              fontSize: 26,
                              width: 300,
                              textAlign: "center",
                              alignSelf: "center",
                              marginTop: 10,
                            }}
                          >
                            {gameContext.language === "english"
                              ? "The Secret is"
                              : "El secreto es"}
                            {"\n"}
                            {"\n"}
                            <View style={{ alignItems: "center" }}>
                              <Entypo
                                name="arrow-bold-down"
                                size={32}
                                color={Colors.lightBlue}
                              />
                            </View>
                          </Text>
                          <Text
                            style={{
                              color: "yellow",
                              fontFamily: "Abstract-Groovy",
                              fontSize: 26,
                              width: 300,
                              textAlign: "center",
                              alignSelf: "center",
                              marginTop: 10,
                            }}
                          >
                            {gameContext.hiddenTrue.toUpperCase()}
                          </Text>
                        </View>
                      )}
                    </View>
                    <View
                      style={{
                        alignSelf: "center",
                      }}
                    >
                      <View style={{ marginTop: 10 }}>
                        <TouchableOpacity onPress={updatePlayerToChangeSecret}>
                          <View style={styles.btnContainerContinue}>
                            <Text
                              style={{
                                color: "black",
                                fontSize: 20,
                                fontWeight: "bold",
                                padding: 5,
                              }}
                            >
                              {gameContext.language === "english"
                                ? "Continue"
                                : "Click para continuar"}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                ) : null}
              </Modal>
            </View>
          }
        </ScrollView>
      ) : (
        <QuestionsScreen
          goToVotingScreen={() =>
            props.navigation.navigate({ routeName: "Voting" })
          }
        />
      )}
    </ScrollView>
  );
};

export default GameScreen;
