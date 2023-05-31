import React, { useContext, useState, useEffect } from "react";
import {
	Text,
	View,
	ScrollView,
	Image,
	ImageBackground,
	TouchableOpacity,
	TouchableHighlight,
	Modal,
} from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import QuestionsAnimales from "../constants/questions/animales";
import QuestionsComida from "../constants/questions/comida";
import QuestionsDeportes from "../constants/questions/deportes";
import QuestionsLugares from "../constants/questions/lugares";
import QuestionsRopa from "../constants/questions/ropa";
import CountDown from "../components/CountDown";
import styles from "../styles/questionsScreen";
import FadeInView from "../components/FadeInView";
import { FontAwesome5 } from "@expo/vector-icons";
import FakeQuestionsScreen from "../components/FakeQuestionsScreen";

const QuestionsScreen = (props) => {
	const gameContext = useContext(GameContext);
	const [startAsking, setStartAsking] = useState(false);
	// const [happyWithAnswer, setHappyWithAnswer] = useState(false);
	const [asker, setAsker] = useState({});
	const [answerer, setAnswerer] = useState({});
	const [noMoreQuestions, setNoMoreQuestions] = useState(false);
	const [questionToAsk, setQuestionToAsk] = useState("");
	const [updateComponent, setUpdateComponent] = useState(0);
	const [summary, setSummary] = useState([]);
	const [modalToShowSummary, setModalToShowSummary] = useState(false);
	const [currentQuestionInMemory, setCurrentQuestionInMemory] =
		useState(undefined);
	const [showFakeQuestionScreen, setShowFakeQuestionScreen] = useState(false);

	useEffect(() => {
		checkForAsker();
		checkForAnswerer();

		let questionsSetTo;

		if (!asker && !answerer) {
			const lastCheckAsker = gameContext.players.filter(
				(randomPlayer) => !randomPlayer.hasAsked
			);
			const lastCheckAnswerer = gameContext.players.filter(
				(randomPlayer) => !randomPlayer.hasAsked
			);
			if (lastCheckAsker.length) {
				checkForAsker();
			} else if (lastCheckAnswerer) {
				checkForAnswerer();
			}
			return setNoMoreQuestions(true);
		}

		//define category
		switch (gameContext.category) {
			case "animales":
			case "animals":
				questionsSetTo = QuestionsAnimales;
				break;
			case "comida":
			case "food":
			case "frutas":
			case "fruits":
				questionsSetTo = QuestionsComida;
				break;
			case "ropa":
			case "clothing":
				questionsSetTo = QuestionsRopa;
				break;
			case "países":
			case "countries":
				questionsSetTo = QuestionsLugares;
				break;
			case "deportes":
			case "sports":
				questionsSetTo = QuestionsDeportes;
				break;
			default:
				questionsSetTo = "comida";
		}

		setQuestionToAsk(
			questionsSetTo[Math.floor(Math.random() * questionsSetTo.length)].language
			// gameContext.language === "english"
			// 	? questionsSetTo[Math.floor(Math.random() * questionsSetTo.length)]
			// 			.language.english
			// 	: questionsSetTo[Math.floor(Math.random() * questionsSetTo.length)]
			// 			.language.spanish
		);

		return () => {
			// console.log("ready");
			// console.log(summary);
		};
	}, [gameContext.players, asker, updateComponent, summary]);

	const checkForAsker = () => {
		const randomAskerArr = gameContext.players.filter(
			(randomPlayer) => !randomPlayer.hasAsked && !randomPlayer.wasAsked
		);
		const secondCheckForAnswerers = gameContext.players.filter(
			(randomPlayer) => !randomPlayer.hasAsked
		);

		const filteredRandomAsker =
			randomAskerArr.length > 0
				? randomAskerArr[Math.floor(Math.random() * randomAskerArr.length)]
				: secondCheckForAnswerers[
						Math.floor(Math.random() * secondCheckForAnswerers.length)
				  ];

		return setAsker(filteredRandomAsker);
	};

	const checkForAnswerer = () => {
		const randomAnswererArr = gameContext.players.filter(
			(randomPlayer) => !randomPlayer.wasAsked && randomPlayer.key !== asker.key
		);
		const filteredRandomAnswerer =
			randomAnswererArr[Math.floor(Math.random() * randomAnswererArr.length)];
		return setAnswerer(filteredRandomAnswerer);
	};

	const useForceUpdate = () => {
		setUpdateComponent(updateComponent + 1);
	};

	const updatePlayersAskStatus = () => {
		const summaryOfQuestionsAndPlayers = {
			key: Math.random().toString(),
			asker: asker.name,
			answerer: answerer.name,
			questionToAsk,
		};

		setSummary([...summary, summaryOfQuestionsAndPlayers]);
		gameContext.setQuestionsSummary([...summary, summaryOfQuestionsAndPlayers]);

		let askerToUpdate = gameContext.players.find(
			(player) => player.key === asker.key
		);
		askerToUpdate.hasAsked = true;
		let answererToUpdate = gameContext.players.find(
			(player) => player.key === answerer.key
		);
		answererToUpdate.wasAsked = true;
		// setHappyWithAnswer(!happyWithAnswer);

		useForceUpdate();
	};

	// const setNextQuestionToShowButton = () => {
	//   setHappyWithAnswer(!happyWithAnswer);
	// };

	const toggleModalToShowSummary = () => {
		setModalToShowSummary(!modalToShowSummary);
	};

	const goToPreviousQuestion = () => {
		setShowFakeQuestionScreen(true);
		const findCurrentQuestion = summary.slice(-1)[0];
		setCurrentQuestionInMemory(findCurrentQuestion);
	};

	const summaryOfQuestionsList =
		summary.length > 0 ? (
			summary.map((summaryObj, index) => {
				return (
					<ScrollView
						contentContainerStyle={{
							borderRadius: 5,
							padding: 5,
							backgroundColor: Colors.backgroundDarkest,
						}}
						key={index}
					>
						<Text style={{ color: "white" }}>
							<Text style={{ color: "yellow", fontWeight: "700" }}>
								{summaryObj.asker}
							</Text>
							{gameContext.language === "english" ? " asked " : " preguntó a "}
							<Text style={{ color: Colors.limeGreen, fontWeight: "700" }}>
								{summaryObj.answerer}
							</Text>
						</Text>
						<Text style={{ color: "white" }}>
							{gameContext.language === "english" ? "Question: " : "Pregunta: "}
							{gameContext.language === "english"
								? summaryObj.questionToAsk.english
								: summaryObj.questionToAsk.spanish}
						</Text>
						<View
							style={{
								borderBottomColor: "white",
								borderBottomWidth: 1,
							}}
						/>
					</ScrollView>
				);
			})
		) : (
			<View>
				<Text
					style={{
						color: "yellow",
						textAlign: "center",
						marginTop: 30,
						fontSize: 18,
					}}
				>
					{gameContext.language === "english"
						? "No questions have been asked yet!"
						: "No se han hecho preguntas todavía!"}
				</Text>
			</View>
		);

	return (
		//BUTTON TO START THE GAME HERE
		<View style={styles.container}>
			<ImageBackground
				source={require("../assets/spy.jpg")}
				style={{ flex: 1, resizeMode: "cover" }}
			>
				{!startAsking ? (
					<View style={{ marginVertical: 180 }}>
						<Image
							style={{
								marginBottom: 20,
								width: 200,
								height: 125,
								alignSelf: "center",
							}}
							source={require("../assets/emoticonConfused.png")}
							resizeMode="cover"
						/>
						<TouchableOpacity onPress={() => setStartAsking(true)}>
							<View style={styles.nextBtnContainer}>
								<Text
									style={{
										color: "black",
										fontSize: 30,
										fontFamily: "Abstract-Groovy",
										padding: 5,
										textAlign: "center",
									}}
								>
									{gameContext.language === "english" ? "START" : "EMPEZAR"}
								</Text>
							</View>
						</TouchableOpacity>
					</View>
				) : (
					// Show Countdown and button to start voting
					<View>
						{noMoreQuestions ? (
							<View>
								<Text style={styles.title}>
									{gameContext.language === "english"
										? "Discussion time"
										: "Tiempo para debatir"}
								</Text>
								<CountDown />
								<TouchableOpacity onPress={props.goToVotingScreen}>
									<View style={styles.nextBtnContainer}>
										<Text
											style={{
												color: "black",
												fontSize: 24,
												// fontWeight: "bold",
												padding: 5,
												textAlign: "center",
												fontFamily: "nexaRust-Handmade",
												textShadowColor: "grey",
												textShadowOffset: { width: -1, height: 1 },
												textShadowRadius: 5,
											}}
										>
											{gameContext.language === "english"
												? "We are ready to vote"
												: "Estamos listos para votar"}
										</Text>
									</View>
								</TouchableOpacity>
								<TouchableOpacity onPress={toggleModalToShowSummary}>
									<View style={styles.resumenPreguntasBtnContainer}>
										<Text
											style={{
												color: "white",
												fontSize: 14,
												fontFamily: "nexaRust-Handmade",
												padding: 5,
												textAlign: "center",
											}}
										>
											{gameContext.language === "english"
												? "Questions Summary"
												: "Resumen de preguntas"}
											<Text>{"\n"}</Text>
											<FontAwesome5
												name="question-circle"
												size={20}
												color="white"
											/>
										</Text>
									</View>
								</TouchableOpacity>
							</View>
						) : (
							<View>
								{showFakeQuestionScreen ? (
									<FakeQuestionsScreen
										styles={styles}
										questionsSummary={summary}
										setShowFakeQuestionScreen={setShowFakeQuestionScreen}
										language={gameContext.language}
										question={currentQuestionInMemory}
									/>
								) : (
									<>
										{/* Questions are getting asked here */}
										<View style={styles.backBtnWrapper}>
											{summary.length > 0 && (
												<TouchableHighlight onPress={goToPreviousQuestion}>
													<FontAwesome5
														name="angle-double-left"
														size={35}
														color="white"
														// backgroundColor={"yellow"}
													/>
												</TouchableHighlight>
											)}
										</View>
										<ScrollView
											contentContainerStyle={styles.questionContainer}
										>
											<FadeInView duration={2000}>
												<Text style={styles.names}>
													{asker ? asker.name : "no hay nada en estado"}
												</Text>
											</FadeInView>
											<Text style={styles.namesAndQuestions}>
												{gameContext.language === "english"
													? "is"
													: "le pregunta"}
											</Text>
											<Text style={styles.namesAndQuestions}>
												{gameContext.language === "english" ? "asking" : "a"}
											</Text>
											<FadeInView duration={4000}>
												<Text style={styles.names}>
													{answerer ? answerer.name : "no hay nada en estado"}
												</Text>
											</FadeInView>
											<Image
												style={{
													...styles.image,
													width: 85,
													height: 90,
													marginVertical: 20,
												}}
												source={require("../assets/emoticonFace.png")}
												resizeMode="cover"
											/>
											<View style={styles.questionSubContainer}>
												<Text style={styles.question}>
													{gameContext.language === "english"
														? questionToAsk.english
														: questionToAsk.spanish}
												</Text>

												{/* Button to go to the next question */}
												<TouchableOpacity onPress={updatePlayersAskStatus}>
													<View style={styles.nextBtnContainer}>
														<Text
															style={{
																color: "black",
																fontSize: 20,
																fontFamily: "nexaRust-Sans",
																padding: 5,
																textAlign: "center",
																textShadowColor: "white",
																textShadowOffset: { width: -1, height: 1 },
																textShadowRadius: 25,
															}}
														>
															{gameContext.language === "english"
																? "NEXT"
																: "SIGUIENTE"}
														</Text>
													</View>
												</TouchableOpacity>
											</View>
											{!gameContext.questionsSummary.length ? null : (
												<TouchableOpacity onPress={toggleModalToShowSummary}>
													<View style={styles.resumenPreguntasBtnContainer}>
														<Text
															style={{
																color: "white",
																fontSize: 14,
																fontFamily: "nexaRust-Handmade",
																padding: 5,
																textAlign: "center",
															}}
														>
															{gameContext.language === "english"
																? "Questions Summary"
																: "Resumen de preguntas"}
															<Text>{"\n"}</Text>
															<FontAwesome5
																name="question-circle"
																size={20}
																color="white"
															/>
														</Text>
													</View>
												</TouchableOpacity>
											)}
										</ScrollView>
									</>
								)}
							</View>
						)}
					</View>
				)}

				{/* Modal to show summary of questions */}
				<Modal
					animationType="slide"
					visible={modalToShowSummary}
					transparent={true}
				>
					<ScrollView contentContainerStyle={styles.modalContainer}>
						<View style={styles.closeBtnContainer}>
							<Text onPress={toggleModalToShowSummary} style={styles.closeBtn}>
								{gameContext.language === "english" ? "Close" : "Cerrar"}
							</Text>
						</View>
						<ScrollView contentContainerStyle={styles.summaryContainer}>
							<Text style={styles.summaryTitle}>
								{gameContext.language === "english"
									? "Questions Summary"
									: "Resumen de preguntas"}
							</Text>
							<View
								style={{
									borderBottomColor: "white",
									borderBottomWidth: 1,
									marginBottom: 5,
								}}
							/>
							{summaryOfQuestionsList}
						</ScrollView>
					</ScrollView>
				</Modal>
			</ImageBackground>
		</View>
	);
};

export default QuestionsScreen;
