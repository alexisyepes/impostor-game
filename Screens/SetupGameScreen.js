import React, { useState, useEffect, useContext } from "react";
import { GameContext } from "../context/PlayerContext";
import {
  Text,
  View,
  TouchableOpacity,
  Keyboard,
  FlatList,
  Modal,
} from "react-native";
import InputName from "../components/InputNames";
import { AntDesign, FontAwesome, Feather, Entypo } from "@expo/vector-icons";
import styles from "../styles/setupGameScreen";
import Colors from "../constants/colors";
import { Video } from "expo-av";
import FadeInView from "../components/FadeInView";

const SetupGameScreen = (props) => {
  const gameContext = useContext(GameContext);
  const [enteredValue, setEnteredValue] = useState("");

  useEffect(() => {}, [GameContext.players, GameContext.category]);

  const nameInputHandler = (inputText) => {
    setEnteredValue(inputText);
  };

  const addPlayersToGame = () => {
    if (!enteredValue) {
      return;
    }

    gameContext.addPlayersToGame(enteredValue.toUpperCase());
    setEnteredValue("");
    Keyboard.dismiss();
  };

  const playersToPlay = gameContext.players.length ? (
    <FlatList
      style={styles.flatList}
      data={gameContext.players}
      renderItem={(itemData) => (
        <FadeInView duration={500}>
          <View style={styles.playerContainer}>
            <Text style={styles.playersNames}>
              {itemData.item.name}
              <TouchableOpacity
                onPress={() => gameContext.deletePlayer(itemData.item.key)}
              >
                <View style={styles.deleteBtn}>
                  <FontAwesome name="trash" size={12} color="white" />
                </View>
              </TouchableOpacity>
            </Text>
          </View>
        </FadeInView>
      )}
    />
  ) : (
    <View style={{ marginTop: 20 }}>
      <Text style={styles.noPlayersText}>
        {gameContext.language === "english"
          ? "No players yet"
          : " No hay Jugadores aun"}
      </Text>

      <Video
        style={{
          zIndex: 0,
          width: 300,
          height: 300,
          alignSelf: "center",
          marginTop: 10,
          borderRadius: 150,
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
      <TouchableOpacity
        onPress={() => {
          props.navigation.navigate({ routeName: "Home" });
        }}
      >
        <View style={styles.buttonMenu}>
          <Entypo name="home" size={30} color={Colors.primary2} />
        </View>
      </TouchableOpacity>
      <Text style={styles.fontHeading}>
        {gameContext.language === "english" ? "Add Players" : "Añade jugadores"}
        <Text style={{ fontFamily: "open-sans" }}> (</Text>max. 10
        <Text style={{ fontFamily: "open-sans" }}>)</Text>
      </Text>
      <View style={{ alignItems: "center" }}>
        <AntDesign name="arrowdown" size={22} color="#79cdf8" />
      </View>
      <InputName
        placeholder={
          gameContext.language === "english" ? "type here" : "escribe aca"
        }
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
            <Text style={{ fontFamily: "nexaRust-Handmade" }}>
              {" "}
              {gameContext.language === "english" ? "Add" : "Agregar"}
            </Text>
          </Feather>
        </View>
      </TouchableOpacity>
      {gameContext.players.length ? (
        <View style={{ marginTop: 15 }}>
          <Text style={styles.fontHeading}>
            {gameContext.language === "english"
              ? "Players List"
              : "Lista de jugadores"}
          </Text>
        </View>
      ) : null}
      {playersToPlay}
      <View style={{ alignItems: "center" }}>
        <Text style={{ marginVertical: 5, fontSize: 18, color: "yellow" }}>
          {gameContext.errMsg}
        </Text>
      </View>
      {gameContext.players.length > 2 ? (
        <TouchableOpacity
          onPress={() => {
            props.navigation.navigate({ routeName: "Category" });
          }}
        >
          <View style={{ alignItems: "center" }}>
            <AntDesign name="arrowdown" size={32} color={Colors.warning} />
            <View style={styles.buttonSelectCategory}>
              <Text style={styles.textOnButtonStartGame}>
                {gameContext.language === "english"
                  ? "SELECT CATEGORY"
                  : "SELECCIONAR CATEGORIA"}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      ) : null}
      {gameContext.category !== "" && gameContext.players.length > 2 ? (
        <View>
          <Modal
            animationType="slide"
            transparent={true}
            visible={gameContext.modalToStartGameVisible}
            onRequestClose={() => gameContext.setModalToStartGameVisible(false)}
          >
            <View style={styles.startGameContainerModal}>
              <View style={styles.closeBtnContainer}>
                <Text
                  onPress={() => gameContext.setModalToStartGameVisible(false)}
                  style={styles.closeBtn}
                >
                  {gameContext.language === "english" ? "Close" : "Cerrar"}
                </Text>
              </View>
              <Text style={styles.textOnCategorySelectedModal}>
                {gameContext.language === "english"
                  ? "Selected Category: \n"
                  : "Categoría seleccionada: \n"}
                <Text style={{ fontFamily: "Abstract-Groovy", fontSize: 28 }}>
                  {gameContext.category.toUpperCase()}
                </Text>
              </Text>
              <TouchableOpacity
                onPress={() => {
                  gameContext.startGame();
                  props.navigation.navigate({ routeName: "Game" });
                  gameContext.setModalToStartGameVisible(false);
                }}
              >
                <View style={styles.buttonStartGame}>
                  <Text style={styles.textOnButtonSelectCategory}>
                    {gameContext.language === "english"
                      ? "START GAME"
                      : "EMPEZAR JUEGO"}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </Modal>
          <View style={styles.startGameContainer}>
            <Text style={styles.textOnCategorySelected}>
              {gameContext.language === "english"
                ? "Selected Category:"
                : "Categoría seleccionada:"}
            </Text>
            <Text
              style={{
                ...styles.textOnCategorySelected,
                backgroundColor: Colors.primary2,
                fontFamily: "Abstract-Groovy",
                color: "white",
              }}
            >
              {gameContext.category.toUpperCase()}
            </Text>
            <TouchableOpacity
              onPress={() => {
                gameContext.startGame();
                props.navigation.navigate({ routeName: "Game" });
                gameContext.setModalToStartGameVisible(false);
              }}
            >
              <View style={styles.buttonStartGame}>
                <Text style={styles.textOnButtonSelectCategory}>
                  {gameContext.language === "english"
                    ? "START GAME"
                    : "EMPEZAR JUEGO"}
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
