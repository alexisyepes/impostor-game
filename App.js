import React, { useState, useReducer, useEffect } from "react";
import {
	LogBox,
	TouchableOpacity,
	View,
	Image,
	StyleSheet,
} from "react-native";
import AnimalesOptions from "./constants/answers/animales";
import Colors from "./constants/colors";
import ComidaOptions from "./constants/answers/comida";
import DeportesOptions from "./constants/answers/deportes";
import FrutasOptions from "./constants/answers/frutas";
import LugaresOptions from "./constants/answers/lugares";
import RopaOptions from "./constants/answers/ropa";
import { GameContext } from "./context/PlayerContext";
import * as Font from "expo-font";
import AppLoading from "expo-app-loading";
import HomeNavigator from "./components/Menu/HomeNavigator";
import { StatusBar } from "expo-status-bar";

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
	const [questionsSummary, setQuestionsSummary] = useState([]);
	const [hiddenTrue, setHiddenTrue] = useState("");
	const [secretImg, setSecretImg] = useState("");
	const [liar, setLiar] = useState("");
	const [errMsg, setErrMsg] = useState("");
	const [modalToStartGameVisible, setModalToStartGameVisible] = useState(false);
	const [loadedFonts, setLoadedFonts] = useState(false);
	const [language, setLanguage] = useState("english");

	// const [_, forceUpdate] = useReducer((x) => x + 1, 0);
	// useEffect(() => {
	// 	console.log("PLAYERS: ", players);
	// }, [players]);

	if (!loadedFonts) {
		return (
			<AppLoading
				startAsync={fetchFonts}
				onFinish={() => setLoadedFonts(true)}
				onError={(err) => console.log(err)}
			/>
		);
	}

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
		if (players.length > 9) {
			return setErrMsg(language === "english" ? "10 PLAYERS MAXIMUM" : "MAXIMO 10 JUGADORES");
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
		theLiar.hasBeenLiarThisManyTimes += 1;

		setLiar(theLiar);

		let options = [];
		switch (category) {
			case "animales":
			case "animals":
				options = AnimalesOptions;
				break;

			case "comida":
			case "food":
				options = ComidaOptions;
				break;

			case "deportes":
			case "sports":
				options = DeportesOptions;
				break;

			case "frutas":
			case "fruits":
				options = FrutasOptions;
				break;

			case "países":
			case "countries":
				options = LugaresOptions;
				break;

			case "ropa":
			case "clothing":
				options = RopaOptions;
				break;

			default:
				break;
		}

		let randomIndex = Math.floor(Math.random() * options.length);
		let actualTrue = options[randomIndex].language[language];
		let image = options[randomIndex].img;

		setSecretImg(image);
		setHiddenTrue(actualTrue);
		setErrMsg("");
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
		setQuestionsSummary([]);
	};

	const deletePlayer = (playerIndex) => {
		const indexOfPlayer = players.filter(
			(player) => player.key !== playerIndex
		);
		setPlayers(indexOfPlayer);
		setErrMsg("");
	};

	const languageSwitchHandler = (language, gameCategory, hiddenSecret) => {
		let options = [];

		switch (gameCategory) {
			case "countries":
			case "países":
				options = LugaresOptions;
				break;

			case "sports":
			case "deportes":
				options = DeportesOptions;
				break;

			case "fruits":
			case "frutas":
				options = FrutasOptions;
				break;

			case "clothing":
			case "ropa":
				options = RopaOptions;
				break;

			case "food":
			case "comida":
				options = ComidaOptions;
				break;

			case "animals":
			case "animales":
				options = AnimalesOptions;
				break;

			default:
				break;
		}

		const hiddenTrueObj = options.find(
			(item) =>
				item.language.english.includes(hiddenSecret) ||
				item.language.spanish.includes(hiddenSecret)
		);

		setHiddenTrue(hiddenTrueObj && hiddenTrueObj.language[language]);
	};

	return (
		<GameContext.Provider
			value={{
				questionsSummary,
				screenMode,
				category,
				players,
				hiddenTrue,
				secretImg,
				liar,
				errMsg,
				modalToStartGameVisible,
				language,
				setQuestionsSummary,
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
			<StatusBar style="dark" />
			<TouchableOpacity onPress={() => console.log("Clicked")}>
				<View style={styles.flagsContainer}>
					<TouchableOpacity
						onPress={() => {
							setLanguage("spanish");
							if (hiddenTrue) {
								languageSwitchHandler("spanish", category, hiddenTrue);
							}
						}}
						style={styles.buttonWrapper}
					>
						<Image
							style={styles.image}
							source={require("./assets/spain.png")}
							resizeMode="cover"
						/>
					</TouchableOpacity>
					<TouchableOpacity
						onPress={() => {
							setLanguage("english");
							if (hiddenTrue) {
								languageSwitchHandler("english", category, hiddenTrue);
							}
						}}
						style={styles.buttonWrapper}
					>
						<Image
							style={styles.image}
							source={require("./assets/uk.png")}
							resizeMode="cover"
						/>
					</TouchableOpacity>
				</View>
			</TouchableOpacity>
			<View style={styles.container}>
				<HomeNavigator />
			</View>
		</GameContext.Provider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		marginTop: 0,
	},
	flagsContainer: {
		paddingTop: 5,
		backgroundColor: Colors.backgroundDarkest,
		marginTop: 20,
		paddingBottom: 0,
		flexDirection: "row", // Display children in a row
		alignItems: "center", // Align items vertically at the center
		justifyContent: "center", // Align items horizontally at the center
	},
	image: {
		width: 26,
		height: 21,
		marginLeft: 20,
	},
});
