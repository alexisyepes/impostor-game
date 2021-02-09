import React, { useState, useEffect, useContext } from "react";
import { GameContext } from "../context/PlayerContext";
import {
  Text,
  View,
  TouchableOpacity,
  Keyboard,
  FlatList,
  Alert,
  Modal,
} from "react-native";
import InputName from "../components/InputNames";
import { AntDesign, FontAwesome, Entypo, Feather } from "@expo/vector-icons";
import styles from "../styles/setupGameScreen";
import Colors from "../constants/colors";
import { Video } from "expo-av";

const SetupGameScreen = (props) => {
  const gameContext = useContext(GameContext);
  const [enteredValue, setEnteredValue] = useState("");
  const [showsQuestions, setShowsQuestions] = useState(false);

  useEffect(() => {
    // console.log(gameContext.players);
  }, [props.players, props.category]);

  const nameInputHandler = (inputText) => {
    setEnteredValue(inputText);
  };

  const addPlayersToGame = () => {
    if (!enteredValue) {
      return;
    }

    props.addPlayersToGame(enteredValue.toUpperCase());
    setEnteredValue("");
    Keyboard.dismiss();
  };

  const playersToPlay = props.players.length ? (
    <FlatList
      data={props.players}
      renderItem={(itemData) => (
        <View style={styles.playerContainer}>
          <Text style={styles.playersNames}>
            {itemData.item.name}
            <TouchableOpacity
              onPress={() => props.deletePlayer(itemData.item.key)}
            >
              <View style={styles.deleteBtn}>
                <FontAwesome name="trash" size={12} color="white" />
              </View>
            </TouchableOpacity>
          </Text>
        </View>
      )}
    />
  ) : (
    <View style={{ marginTop: 20 }}>
      <Text style={styles.noPlayersText}>No hay Jugadores aún</Text>

      <Video
        style={{
          zIndex: 0,
          width: 300,
          height: 300,
          alignSelf: "center",
        }}
        shouldPlay
        source={require("../assets/handMoving.mp4")}
        isLooping
        resizeMode="cover"
        rate={1.0}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={props.setScreenToHome}>
        <View style={styles.button}>
          <AntDesign name="home" size={24} color="white" />
        </View>
      </TouchableOpacity>
      <Text style={styles.fontHeading}>
        Añade jugadores <Text style={{ fontFamily: "open-sans" }}>(</Text>max. 8
        <Text style={{ fontFamily: "open-sans" }}>)</Text>
      </Text>
      <View style={{ alignItems: "center" }}>
        <AntDesign name="arrowdown" size={22} color="#79cdf8" />
      </View>
      <InputName
        placeholder="escribe aca"
        style={styles.input}
        blurOnSubmit={true}
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={10}
        onChangeText={nameInputHandler}
        value={enteredValue}
        onSubmitEditing={() => addPlayersToGame(enteredValue)}
      />
      <TouchableOpacity onPress={() => addPlayersToGame(enteredValue)}>
        <View style={styles.button}>
          <Feather name="user-plus" size={22} color="white">
            <Text style={{ fontFamily: "nexaRust-Handmade" }}> Agregar</Text>
          </Feather>
        </View>
      </TouchableOpacity>
      {props.players.length ? (
        <View style={{ marginTop: 15 }}>
          <Text style={styles.fontHeading}>Lista de jugadores</Text>
        </View>
      ) : null}
      {playersToPlay}
      <View style={{ alignItems: "center" }}>
        <Text style={{ marginVertical: 5, fontSize: 18, color: "yellow" }}>
          {props.errMsg}
        </Text>
      </View>
      {props.players.length > 2 ? (
        <TouchableOpacity onPress={props.setScreenToCategoryScreen}>
          <View style={{ alignItems: "center" }}>
            <AntDesign name="arrowdown" size={32} color={Colors.warning} />
            <View style={styles.buttonSelectCategory}>
              <Text style={styles.textOnButtonStartGame}>
                SELECCIONAR CATEGORIA
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      ) : null}
      {props.category !== "" ? (
        <View>
          <Modal
            animationType="slide"
            transparent={true}
            visible={props.modalToStartGameVisible}
            onRequestClose={() => props.setModalToStartGameVisible(false)}
          >
            <View style={styles.startGameContainerModal}>
              <View style={styles.closeBtnContainer}>
                <Text
                  onPress={() => props.setModalToStartGameVisible(false)}
                  style={styles.closeBtn}
                >
                  Cerrar
                </Text>
              </View>
              <Text style={styles.textOnCategorySelectedModal}>
                Categoría seleccionada:
                <Text style={{ fontFamily: "nexaRust-Sans" }}>
                  {" "}
                  {props.category.toUpperCase()}
                </Text>
              </Text>
              <TouchableOpacity onPress={props.setScreenToGameScreen}>
                <View style={styles.buttonStartGame}>
                  <Text style={styles.textOnButtonSelectCategory}>
                    EMPEZAR JUEGO
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </Modal>
          <View style={styles.startGameContainer}>
            <Text style={styles.textOnCategorySelected}>
              Categoria seleccionada:{" "}
              <Text
                style={{
                  backgroundColor: Colors.primary2,
                  marginLeft: 15,
                  fontFamily: "nexaRust-Slab",
                }}
              >
                {props.category.toUpperCase()}
              </Text>
            </Text>
            <TouchableOpacity onPress={props.setScreenToGameScreen}>
              <View style={styles.buttonStartGame}>
                <Text style={styles.textOnButtonSelectCategory}>
                  EMPEZAR JUEGO
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default SetupGameScreen;
