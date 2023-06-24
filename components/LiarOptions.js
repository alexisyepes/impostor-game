import React, { useContext, useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { GameContext } from "../context/PlayerContext";
import animalesAnswers from "../constants/answers/animales";
import comidaAnswers from "../constants/answers/comida";
import deportesAnswers from "../constants/answers/deportes";
import frutasAnswers from "../constants/answers/frutas";
import lugaresAnswers from "../constants/answers/lugares";
import ropaAnswers from "../constants/answers/ropa";
import Colors from "../constants/colors";
import ScreenResults from "../Screens/ResultsScreen";
import styles from "../styles/liarOptions";
import { Video } from "expo-av";

const categoryMappings = {
	animales: animalesAnswers,
	animals: animalesAnswers,
	comida: comidaAnswers,
	food: comidaAnswers,
	deportes: deportesAnswers,
	sports: deportesAnswers,
	frutas: frutasAnswers,
	fruits: frutasAnswers,
	países: lugaresAnswers,
	countries: lugaresAnswers,
	ropa: ropaAnswers,
	clothing: ropaAnswers,
};

const LiarOptions = (props) => {
	const gameContext = useContext(GameContext);
	const categoryOptions =
		categoryMappings[
			gameContext.language === "english"
				? gameContext.category &&
				  gameContext.category.language &&
				  gameContext.category.language.english
				: gameContext.category &&
				  gameContext.category.language &&
				  gameContext.category.language.spanish
		];

	const [possibleAnswers, setPossibleAnswers] = useState([
		categoryOptions &&
			categoryOptions.find(
				(item) =>
					item.language.english.includes(gameContext.hiddenTrue) ||
					item.language.spanish.includes(gameContext.hiddenTrue)
			).language,
	]);

	const [chosenAnswer, setChosenAnswer] = useState("");
	const [liarChoosing, setLiarChoosing] = useState(false);
	const [showFinalSecret, setShowFinalSecret] = useState(false);
	const [screenResults, setScreenResults] = useState(false);
	const [initialTime, setInitialTime] = useState("");
	const [startTimer, setStartTimer] = useState(false);
	const [resultImg, setResultImg] = useState("");
	const [showVictory, setShowVictory] = useState(false);

	const shuffleArray = (array) => {
		let shuffledArray = [...array]; // Create a copy of the array
		for (let i = shuffledArray.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[shuffledArray[i], shuffledArray[j]] = [
				shuffledArray[j],
				shuffledArray[i],
			];
		}
		return shuffledArray; // Return the shuffled array...
	};

	useEffect(() => {
		if (initialTime > 0) {
			setTimeout(() => {
				setInitialTime(initialTime - 1);
			}, 1000);
		} else if (initialTime === 0) {
			setStartTimer(false);
			setInitialTime("");
			setShowFinalSecret(true);
		}

		if (categoryOptions) {
			let filteredArr = categoryOptions.filter(
				(answer) =>
					answer.language.english !== gameContext.hiddenTrue ||
					answer.language.spanish !== gameContext.hiddenTrue
			);
			let randomAnswers =
				filteredArr[Math.floor(Math.random() * filteredArr.length)].language;

			if (possibleAnswers.length < 5) {
				const checkForDuplicates = possibleAnswers.filter(
					(answer) => answer !== randomAnswers
				);
				const shuffledAnswers = shuffleArray([
					...checkForDuplicates,
					randomAnswers,
				]);
				setPossibleAnswers(shuffledAnswers);
			}
		}
	}, [possibleAnswers, initialTime, startTimer]);

	const checkLiarAnswer = () => {
		setLiarChoosing(true);
		setInitialTime(5);
		setStartTimer(true);
		let findLiar = gameContext.players.find((player) => player.isLiar);

		if (
			chosenAnswer.english === gameContext.hiddenTrue ||
			chosenAnswer.spanish === gameContext.hiddenTrue
		) {
			setShowVictory(true);
			findLiar.score = findLiar.score + 50;
			findLiar.totalScore = findLiar.totalScore + 50;
		} else {
			setResultImg(require("../assets/emoticonScared.png"));
			setShowVictory(false);
			findLiar.score = findLiar.score;
			findLiar.totalScore = findLiar.totalScore;
		}
	};

	return (
		<ScrollView contentContainerStyle={{ marginBottom: 10 }}>
			{!liarChoosing ? (
				<ScrollView>
					<Text style={{ ...styles.title, color: "white", marginBottom: 15 }}>
						{gameContext.liar.name}
					</Text>
					<Text style={styles.title}>
						{gameContext.language === "english"
							? "What do you think it was?"
							: "Que crees que era?"}
					</Text>
					<ScrollView contentContainerStyle={{ marginBottom: 30 }}>
						{possibleAnswers.length
							? possibleAnswers.map((answer, index) => {
									return (
										<TouchableOpacity
											onPress={() => setChosenAnswer(answer)}
											key={index}
										>
											<Text style={styles.answers}>
												{answer
													? gameContext.language === "english"
														? answer.english
														: answer.spanish
													: ""}
											</Text>
										</TouchableOpacity>
									);
							  })
							: null}
						{chosenAnswer ? (
							<ScrollView contentContainerStyle={styles.confirmContainer}>
								<Text style={styles.chosenAnswer}>
									{gameContext.language === "english"
										? "Do you choose\n"
										: "Escoges "}
									{gameContext.language === "english"
										? chosenAnswer.english
										: chosenAnswer.spanish + "?"}
								</Text>
								<TouchableOpacity onPress={checkLiarAnswer}>
									<Text style={styles.confirmBtn}>
										{gameContext.language === "english"
											? "Confirm"
											: "Confirmar"}
									</Text>
								</TouchableOpacity>
							</ScrollView>
						) : null}
					</ScrollView>
				</ScrollView>
			) : (
				<ScrollView contentContainerStyle={styles.trueRevealedContainer}>
					{screenResults ? (
						<ScreenResults
							goToHomeScreen={props.goToHomeScreen}
							goToSetupGameScreen={props.goToSetupGameScreen}
						/>
					) : (
						<View>
							{showFinalSecret ? (
								<View>
									<Text
										style={{
											...styles.chosenAnswer,
											backgroundColor: "white",
											color: Colors.primary2,
										}}
									>
										{gameContext.language === "english"
											? "And the secret\nwas..."
											: "Y en realidad es..."}
									</Text>

									{!showVictory ? (
										<Image
											style={{
												...styles.image,
												width: 160,
												height: 145,
											}}
											source={resultImg}
											resizeMode="cover"
										/>
									) : (
										<Video
											style={{
												zIndex: 1,
												width: 360,
												height: 145,
											}}
											shouldPlay
											source={require("../assets/fireworks.mp4")}
											isLooping
											resizeMode="cover"
											rate={1.0}
										/>
									)}
									<Text
										style={{
											...styles.chosenAnswer,
											fontSize: 32,
											backgroundColor: "white",
										}}
									>
										{gameContext.hiddenTrue}
									</Text>
									<Image
										style={{
											marginTop: 0,
											width: 140,
											height: 100,
											alignSelf: "center",
											borderRadius: 3,
										}}
										source={{ uri: gameContext.secretImg }}
									/>
									<TouchableOpacity onPress={() => setScreenResults(true)}>
										<Text style={{ ...styles.confirmBtn, marginTop: 10 }}>
											{gameContext.language === "english"
												? "See Scoreboard"
												: "Ver Puntuacion"}
										</Text>
									</TouchableOpacity>
								</View>
							) : (
								<View>
									<Text
										style={{
											...styles.chosenAnswer,
											backgroundColor: Colors.limeGreen,
											color: "black",
										}}
									>
										{gameContext.liar.name}
										{gameContext.language === "english"
											? " thinks the\nsecret is..."
											: " cree que es..."}
									</Text>
									<Text style={styles.chosenAnswer}>
										{gameContext.language === "english"
											? chosenAnswer.english
											: chosenAnswer.spanish}
									</Text>
									<Text style={styles.timer}>{initialTime}</Text>
								</View>
							)}
						</View>
					)}
				</ScrollView>
			)}
		</ScrollView>
	);
};

export default LiarOptions;
