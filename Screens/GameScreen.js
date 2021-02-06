import React, { useState, useEffect, useReducer, useContext } from "react";
import {
  View,
  Text,
  Button,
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
  const [revealHiddenTrue, setRevealHiddenTrue] = useState(false);
  const [playerToSeeSecret, setPlayerToSeeSecret] = useState({});
  const [updateComponent, setUpdateComponent] = useState(0);
  const [showQuestions, setShowQuestions] = useState(false);
  const [modalSecret, setModalSecret] = useState(false);
  const gameContext = useContext(GameContext);
  // const [showsQuestions, setShowsQuestions] = useState(false);

  useEffect(() => {
    const filteredPlayers = props.players.filter(
      (player) => !player.hasSeenSecret
    );
    if (filteredPlayers.length === 0) {
      return setShowQuestions(true);
    } else {
      findPlayerRandomly();
    }
  }, [props.players, updateComponent]);

  const findPlayerRandomly = () => {
    const filteredPlayers = props.players.filter(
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
    let playerToUpdate = props.players.find(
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
    <View style={styles.container}>
      {!showQuestions ? (
        <View>
          <Text style={styles.fontHeading}>Oculta la pantalla</Text>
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
                Haz click sobre el botón si tú eres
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
                      Mostrar Secreto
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
                        Categoría: {gameContext.category.toUpperCase()}
                      </Text>
                    </View>
                    <View
                      style={{
                        ...styles.infoModalTextContainer,
                        backgroundColor: Colors.primary2,
                      }}
                    >
                      <Text style={styles.categoryTitle}>
                        Jugador: {playerToSeeSecret.name.toUpperCase()}
                      </Text>
                    </View>
                    <Text style={styles.fontHeadingSecond}>
                      <Text
                        style={{ color: "yellow", fontFamily: "nexaRust-Slab" }}
                      >
                        {!playerToSeeSecret.isLiar
                          ? props.hiddenTrue.toUpperCase()
                          : "Tú eres el impostor, actúa como si supieras!"}
                      </Text>
                    </Text>
                    <View
                      style={{
                        width: 250,
                        alignSelf: "center",
                      }}
                    >
                      <View style={{ marginTop: 10, alignSelf: "center" }}>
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
                              Click para continuar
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
        </View>
      ) : (
        <QuestionsScreen />
      )}
    </View>
  );
};

export default GameScreen;
