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
			return setErrMsg("Máximo 10 Jugadores!");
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
		let image;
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
			image = AnimalesOptions.find(
				(animal) =>
					animal.language.spanish === actualTrue ||
					animal.language.english === actualTrue
			).img;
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
			image = ComidaOptions.find(
				(animal) =>
					animal.language.spanish === actualTrue ||
					animal.language.english === actualTrue
			).img;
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
								console.log(category);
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
		backgroundColor: Colors.background,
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
