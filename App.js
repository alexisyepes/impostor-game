import React, { useState, useReducer, useEffect } from "react";
import { LogBox } from "react-native";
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
import HomeNavigator from "./components/Menu/HomeNavigator";

LogBox.ignoreAllLogs();

const fetchFonts = () => {
  return Font.loadAsync({
    "nexaRust-Slab": require("./assets/fonts/NexaRustSlab-BlackShadow01.otf"),
    "nexaRust-Sans": require("./assets/fonts/NexaRustSans-Black.otf"),
    "nexaRust-Handmade": require("./assets/fonts/NexaRustHandmade-Extended.otf"),
    "open-sans": require("./assets/fonts/OpenSans-Regular.ttf"),
    "OpenSans-Bold": require("./assets/fonts/OpenSans-Bold.ttf"),
    "Abstract-Groovy": require("./assets/fonts/AbstractGroovy-K7Zdy.ttf"),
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
  const [language, setLanguage] = useState("english");

  // const [_, forceUpdate] = useReducer((x) => x + 1, 0);

  useEffect(() => {}, [players, LiarOptions]);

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

  const resetGame = () => {
    setPlayers([]);
    setCategory("");
    setLiar("");
    setHiddenTrue("");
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
    if (category === "animales" || category === "animals") {
      if (language === "english") {
        actualTrue =
          AnimalesOptions[Math.floor(Math.random() * AnimalesOptions.length)]
            .language.english;
      } else {
        actualTrue =
          AnimalesOptions[Math.floor(Math.random() * AnimalesOptions.length)]
            .language.spanish;
      }
    }

    if (category === "comida" || category === "food") {
      if (language === "english") {
        actualTrue =
          ComidaOptions[Math.floor(Math.random() * ComidaOptions.length)]
            .language.english;
      } else {
        actualTrue =
          ComidaOptions[Math.floor(Math.random() * ComidaOptions.length)]
            .language.spanish;
      }
    }
    if (category === "deportes" || category === "sports") {
      if (language === "english") {
        actualTrue =
          DeportesOptions[Math.floor(Math.random() * DeportesOptions.length)]
            .language.english;
      } else {
        actualTrue =
          DeportesOptions[Math.floor(Math.random() * DeportesOptions.length)]
            .language.spanish;
      }
    }
    if (category === "frutas" || category === "fruits") {
      if (language === "english") {
        actualTrue =
          FrutasOptions[Math.floor(Math.random() * FrutasOptions.length)]
            .language.english;
      } else {
        actualTrue =
          FrutasOptions[Math.floor(Math.random() * FrutasOptions.length)]
            .language.spanish;
      }
    }
    if (category === "países" || category === "countries") {
      if (language === "english") {
        actualTrue =
          LugaresOptions[Math.floor(Math.random() * LugaresOptions.length)]
            .language.english;
      } else {
        actualTrue =
          LugaresOptions[Math.floor(Math.random() * LugaresOptions.length)]
            .language.spanish;
      }
    }
    if (category === "ropa" || category === "clothing") {
      if (language === "english") {
        actualTrue =
          RopaOptions[Math.floor(Math.random() * RopaOptions.length)].language
            .english;
      } else {
        actualTrue =
          RopaOptions[Math.floor(Math.random() * RopaOptions.length)].language
            .spanish;
      }
    }
    setHiddenTrue(actualTrue);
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
        errMsg,
        modalToStartGameVisible,
        language,
        setLanguage,
        resetGame,
        setScreenToHomeScreen,
        setPlayers,
        setCategory,
        playAgain,
        addPlayersToGame,
        deletePlayer,
        setModalToStartGameVisible,
        startGame,
      }}
    >
      <HomeNavigator />
    </GameContext.Provider>
  );
}
