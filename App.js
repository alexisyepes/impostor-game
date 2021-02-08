import React, { useState, useReducer, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import HomeScreen from "./Screens/HomeScreen";
import SetupGameScreen from "./Screens/SetupGameScreen";
import CategoryScreen from "./Screens/CategoryScreen";
import GameScreen from "./Screens/GameScreen";
import VotingScreen from "./Screens/VotingScreen";
import Colors from "./constants/colors";
import AnimalesOptions from "./constants/answers/animales";
import ComidaOptions from "./constants/answers/comida";
import DeportesOptions from "./constants/answers/deportes";
import FrutasOptions from "./constants/answers/frutas";
import LugaresOptions from "./constants/answers/lugares";
import RopaOptions from "./constants/answers/ropa";
import { GameContext } from "./context/PlayerContext";
import * as Font from "expo-font";
import AppLoading from "expo-app-loading";
import LiarOptions from "./components/LiarOptions";

const fetchFonts = () => {
  return Font.loadAsync({
    "nexaRust-Slab": require("./assets/fonts/NexaRustSlab-BlackShadow01.otf"),
    "nexaRust-Sans": require("./assets/fonts/NexaRustSans-Black.otf"),
    "nexaRust-Handmade": require("./assets/fonts/NexaRustHandmade-Extended.otf"),
    "open-sans": require("./assets/fonts/OpenSans-Regular.ttf"),
    "OpenSans-Bold": require("./assets/fonts/OpenSans-Bold.ttf"),
  });
};

export default function App() {
  const [screenMode, setScreenMode] = useState("home");
  const [category, setCategory] = useState("");
  const [players, setPlayers] = useState([]);
  const [hiddenTrue, setHiddenTrue] = useState("");
  const [liar, setLiar] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [modalToStartGameVisible, setModalToStartGameVisible] = useState(false);
  const [loadedFonts, setLoadedFonts] = useState(false);
  const [updateComponent, setUpdateComponent] = useState(0);

  // const [_, forceUpdate] = useReducer((x) => x + 1, 0);

  useEffect(() => {
    // console.log(players);
  }, [players, LiarOptions]);

  if (!loadedFonts) {
    return (
      <AppLoading
        startAsync={fetchFonts}
        onFinish={() => setLoadedFonts(true)}
        onError={(err) => console.log(err)}
      />
    );
  }

  const useForceUpdate = () => {
    setUpdateComponent(updateComponent + 1);
  };

  const setScreenToHome = () => {
    setScreenMode("home");
  };

  const addPlayersToGame = (newPlayer) => {
    const newPlayerObj = {
      name: newPlayer,
      score: 0,
      totalScore: 0,
      isLiar: false,
      key: Math.random().toString(),
      hasAsked: false,
      wasAsked: false,
      showSecret: false,
      hasSeenSecret: false,
      voted: false,
      votesReceived: 0,
      hasBeenLiarThisManyTimes: 0,
    };
    if (players.length > 7) {
      return setErrMsg("Máximo 8 Jugadores!");
    }
    setPlayers([...players, newPlayerObj]);
  };

  const setScreenToSetupGameScreen = () => {
    setScreenMode("setupGame");
  };

  const setScreenToVotingScreen = () => {
    setScreenMode("voting");
  };

  const setScreenToCategoryScreen = () => {
    setScreenMode("category");
    setErrMsg("");
  };

  const resetGame = () => {
    setCategory("");
    setLiar("");
    setHiddenTrue("");
    setScreenMode("home");
  };

  const startGame = () => {
    let theLiarArr = players.filter(
      (player) =>
        !player.isLiar &&
        player.hasBeenLiarThisManyTimes >= 0 &&
        player.hasBeenLiarThisManyTimes < 2
    );

    let theLiar = theLiarArr[Math.floor(Math.random() * theLiarArr.length)];

    theLiar.isLiar = true;
    theLiar.hasBeenLiarThisManyTimes = theLiar.hasBeenLiarThisManyTimes + 1;
    let actualTrue;
    setLiar(theLiar);
    if (category === "animales") {
      actualTrue =
        AnimalesOptions[Math.floor(Math.random() * AnimalesOptions.length)];
    }
    if (category === "comida") {
      actualTrue =
        ComidaOptions[Math.floor(Math.random() * ComidaOptions.length)];
    }
    if (category === "deportes") {
      actualTrue =
        DeportesOptions[Math.floor(Math.random() * DeportesOptions.length)];
    }
    if (category === "frutas") {
      actualTrue =
        FrutasOptions[Math.floor(Math.random() * FrutasOptions.length)];
    }
    if (category === "países") {
      actualTrue =
        LugaresOptions[Math.floor(Math.random() * LugaresOptions.length)];
    }
    if (category === "ropa") {
      actualTrue = RopaOptions[Math.floor(Math.random() * RopaOptions.length)];
    }
    setHiddenTrue(actualTrue);
  };

  const setScreenToGameScreen = () => {
    setScreenMode("game");
    startGame();
    // console.log(hiddenTrue);
  };

  const setScreenToHomeScreen = () => {
    setPlayers(
      players.map(
        ({
          hasAsked,
          hasSeenSecret,
          score,
          showSecret,
          voted,
          votesReceived,
          wasAsked,
          isLiar,
          ...rest
        }) => ({
          ...rest,
          isLiar: false,
          hasAsked: false,
          hasSeenSecret: false,
          score: 0,
          showSecret: false,
          voted: false,
          votesReceived: 0,
          wasAsked: false,
        })
      )
    );
    setScreenMode("home");
    setCategory("");
    setLiar("");
  };

  const playAgain = () => {
    setPlayers(
      players.map(
        ({
          hasAsked,
          hasSeenSecret,
          score,
          showSecret,
          voted,
          votesReceived,
          wasAsked,
          isLiar,
          ...rest
        }) => ({
          ...rest,
          isLiar: false,
          hasAsked: false,
          hasSeenSecret: false,
          score: 0,
          showSecret: false,
          voted: false,
          votesReceived: 0,
          wasAsked: false,
        })
      )
    );
    setScreenMode("setupGame");
    setCategory("");
    setLiar("");
  };

  const deletePlayer = (playerIndex) => {
    const indexOfPlayer = players.filter(
      (player) => player.key !== playerIndex
    );
    setPlayers(indexOfPlayer);
    setErrMsg("");
  };

  return (
    <GameContext.Provider
      value={{
        screenMode,
        category,
        players,
        hiddenTrue,
        liar,
        resetGame,
        setScreenToVotingScreen,
        setScreenToHomeScreen,
        setPlayers,
        playAgain,
      }}
    >
      <View
        style={{
          ...styles.container,
          backgroundColor:
            screenMode === "game"
              ? "black"
              : screenMode === "voting"
              ? "black"
              : Colors.background,
        }}
      >
        {screenMode === "home" ? (
          <HomeScreen setScreenToSetupGameScreen={setScreenToSetupGameScreen} />
        ) : screenMode === "setupGame" ? (
          <SetupGameScreen
            addPlayersToGame={addPlayersToGame}
            setScreenToHome={setScreenToHome}
            players={players}
            deletePlayer={deletePlayer}
            setScreenToCategoryScreen={setScreenToCategoryScreen}
            category={category}
            setScreenToGameScreen={setScreenToGameScreen}
            modalToStartGameVisible={modalToStartGameVisible}
            setModalToStartGameVisible={setModalToStartGameVisible}
            errMsg={errMsg}
          />
        ) : screenMode === "category" ? (
          <CategoryScreen
            setScreenToCategoryScreen={setScreenToCategoryScreen}
            setScreenToSetupGameScreen={setScreenToSetupGameScreen}
            setScreenToHome={setScreenToHome}
            category={category}
            setCategory={setCategory}
            setModalToStartGameVisible={setModalToStartGameVisible}
          />
        ) : screenMode === "game" ? (
          <GameScreen
            players={players}
            category={category}
            liar={liar}
            setLiar={setLiar}
            hiddenTrue={hiddenTrue}
            resetGame={resetGame}
          />
        ) : screenMode === "voting" ? (
          <VotingScreen players={players} />
        ) : (
          <SetupGameScreen
            addPlayersToGame={addPlayersToGame}
            setScreenToHome={setScreenToHome}
            players={players}
            deletePlayer={deletePlayer}
            setScreenToCategoryScreen={setScreenToCategoryScreen}
            category={category}
            setScreenToGameScreen={setScreenToGameScreen}
            modalToStartGameVisible={modalToStartGameVisible}
            setModalToStartGameVisible={setModalToStartGameVisible}
            errMsg={errMsg}
          />
        )}
      </View>
    </GameContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
