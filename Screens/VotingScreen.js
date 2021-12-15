import React, { useContext, useState, useEffect, useCallback } from "react";
import {
	View,
	ScrollView,
	Text,
	Image,
	TouchableOpacity,
	BackHandler,
	Modal,
} from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import { Entypo, FontAwesome5 } from "@expo/vector-icons";
import VotingResults from "../components/VotingResults";
import styles from "../styles/votingScreen";
import modalStyles from "../styles/questionsScreen";
import {
	ScrollIntoView, // enhanced View container
	wrapScrollView, // simple wrapper, no config
} from "react-native-scroll-into-view";

const CustomScrollView = wrapScrollView(ScrollView);

const options = {
	align: "bottom",
	animated: true,
	immediate: false,
	insets: {
		top: 0,
		bottom: 0,
	},
};

const VotingScreen = (props) => {
	const gameContext = useContext(GameContext);
	const [voter, setVoter] = useState("");
	const [showAllPlayers, setShowAllPlayers] = useState(false);
	const [votedFor, setVotedFor] = useState(false);
	const [updateComponent, setUpdateComponent] = useState(0);
	const [errVoter, setErrVoter] = useState("");
	const [results, setResults] = useState(false);
	const [modalForQuestionsSummary, setModalForQuestionsSummary] =
		useState(false);
	const [mostVoted, setMostVoted] = useState("");

	useEffect(() => {
		const backHandler = BackHandler.addEventListener(
			"hardwareBackPress",
			() => true
		);
		return () => backHandler.remove();
	}, []);

	useEffect(() => {
		findVoterRandomly();
	}, [gameContext.players, updateComponent]);

	const findVoterRandomly = () => {
		const votersArr = gameContext.players.filter((player) => !player.voted);
		if (votersArr.length === 0) {
			findTheMostVotedPlayer();
			return setResults(true);
		}
		const randomVoter = votersArr[Math.floor(Math.random() * votersArr.length)];
		setVoter(randomVoter);
	};

	const findTheMostVotedPlayer = () => {
		const maxValueOfY = Math.max(
			...gameContext.players.map((o) => o.votesReceived),
			0
		);
		const checkForTies = gameContext.players.filter(
			(player) => player.votesReceived === maxValueOfY
		);
		if (checkForTies.length > 1) {
			setMostVoted(
				gameContext.language === "english" ? "It's a tie" : "Es un empate"
			);
		} else {
			setMostVoted(checkForTies[0]);
		}
	};

	const setVoteConfiguration = () => {
		if (voter.key === votedFor.key) {
			return setErrVoter("No puedes votar por tí");
		} else {
			setVotedFor("");
			let voterToUpdate = gameContext.players.find(
				(player) => player.key === voter.key
			);
			let votedForToUpdate = gameContext.players.find(
				(player) => player.key === votedFor.key
			);
			voterToUpdate.voted = true;
			votedForToUpdate.votesReceived = votedForToUpdate.votesReceived + 1;

			if (votedFor.isLiar) {
				voterToUpdate.score = voterToUpdate.score + 25;
				voterToUpdate.totalScore = voterToUpdate.totalScore + 25;
			}

			findVoterRandomly();
			useForceUpdate();
		}
	};

	const useForceUpdate = () => {
		setUpdateComponent(updateComponent + 1);
		setShowAllPlayers(false);
		setErrVoter("");
	};

	const summaryOfQuestionsList =
		gameContext.questionsSummary.length > 0 ? (
			gameContext.questionsSummary.map((summaryObj) => {
				return (
					<ScrollView
						contentContainerStyle={{
							borderRadius: 5,
							padding: 5,
							backgroundColor: Colors.backgroundDarkest,
						}}
						key={summaryObj.key}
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
							{summaryObj.questionToAsk}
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
		<ScrollView contentContainerStyle={styles.votingContainer}>
			<CustomScrollView
				// Can provide default options (overrideable)
				scrollIntoViewOptions={options}
			>
				{results ? (
					<VotingResults
						mostVoted={mostVoted}
						goToHomeScreen={() =>
							props.navigation.replace({ routeName: "Home" })
						}
						goToSetupGameScreen={() =>
							props.navigation.replace({ routeName: "Setup" })
						}
					/>
				) : (
					<ScrollView contentContainerStyle={{ paddingVertical: 20 }}>
						<Text style={styles.votingTitle}>
							{gameContext.language === "english"
								? "VOTING TIME"
								: "VOTACIONES"}
						</Text>
						<View
							style={{
								borderBottomColor: "white",
								borderBottomWidth: 1,
							}}
						/>
						{showAllPlayers ? (
							<ScrollView contentContainerStyle={styles.allPlayersContainer}>
								<Text
									style={{
										color: "yellow",
										textAlign: "center",
										marginTop: 20,
										fontFamily: "Abstract-Groovy",
										fontSize: 26,
										textShadowColor: "white",
										textShadowOffset: { width: -1, height: 1 },
										textShadowRadius: 10,
									}}
								>
									{gameContext.language === "english" ? "You are " : "Eres "}
									{voter.name}
								</Text>
								<Text
									style={{
										color: "white",
										textAlign: "center",
										marginTop: 10,
										fontFamily: "nexaRust-Handmade",
										fontSize: 22,
										textShadowColor: "white",
										textShadowOffset: { width: -1, height: 1 },
										textShadowRadius: 20,
									}}
								>
									{gameContext.language === "english"
										? "Who do you think \nthe Impostor is?"
										: "Quien crees que \nes el Impostor?"}
								</Text>
								{gameContext.players.map((player) => {
									return (
										<TouchableOpacity
											onPress={() => setVotedFor(player)}
											style={styles.namesChoicesContainer}
											key={player.key}
										>
											<Text style={styles.votingNamesChoices}>
												{player.name.toUpperCase()}
											</Text>
										</TouchableOpacity>
									);
								})}
								{votedFor ? (
									<ScrollView contentContainerStyle={{ paddingVertical: 20 }}>
										<ScrollView
											contentContainerStyle={{
												alignItems: "center",
												marginVertical: 20,
											}}
										>
											<Text
												style={{
													color: Colors.warning,
													fontSize: 32,
													fontFamily: "Abstract-Groovy",
													textShadowColor: "white",
													textShadowOffset: { width: -1, height: 1 },
													textShadowRadius: 10,
												}}
											>
												{gameContext.language === "english"
													? "I vote for"
													: "Mi voto es por"}
											</Text>
											<View style={{ alignItems: "center" }}>
												<Entypo
													name="arrow-bold-down"
													size={32}
													color={Colors.lightBlue}
												/>
											</View>
											<Text
												style={{
													color: Colors.limeGreen,
													fontSize: 40,
													fontFamily: "Abstract-Groovy",
													textShadowColor: "white",
													textShadowOffset: { width: -1, height: 1 },
													textShadowRadius: 10,
													marginTop: 10,
													padding: 10,
													borderRadius: 5,
													borderColor: "white",
													borderWidth: 1,
												}}
											>
												{votedFor.name}
											</Text>
										</ScrollView>
										<Text style={styles.error}>{errVoter}</Text>
										<ScrollIntoView>
											<TouchableOpacity onPress={setVoteConfiguration}>
												<View style={styles.confirmBtn}>
													<Text
														style={{
															color: "black",
															fontSize: 25,
															padding: 5,
															textAlign: "center",
															fontFamily: "Abstract-Groovy",
														}}
													>
														{gameContext.language === "english"
															? "Confirm vote"
															: "Confirmar voto"}
													</Text>
												</View>
											</TouchableOpacity>
										</ScrollIntoView>
									</ScrollView>
								) : null}
							</ScrollView>
						) : (
							<View style={styles.playerContainer}>
								<Text style={styles.votingText}>
									{gameContext.language === "english"
										? "Touch the green"
										: "Toca el boton"}
								</Text>
								<Text style={styles.votingText}>
									{gameContext.language === "english"
										? "button if you are"
										: "verde si tu eres"}
								</Text>
								<Text style={styles.names}>{voter.name}</Text>
								<View style={{ alignItems: "center" }}>
									<Entypo
										name="arrow-bold-down"
										size={42}
										color={Colors.warning}
									/>
								</View>
								<TouchableOpacity onPress={() => setShowAllPlayers(true)}>
									<View style={styles.nextBtnContainer}>
										<Text
											style={{
												color: "black",
												fontSize: 30,
												textShadowColor: "white",
												textShadowOffset: { width: -1, height: 1 },
												textShadowRadius: 20,
												textAlign: "center",
												fontFamily: "Abstract-Groovy",
											}}
										>
											{gameContext.language === "english" ? "I'm" : "Soy"}
										</Text>
										<Text
											style={{
												color: "black",
												fontSize: 30,
												textAlign: "center",
												fontFamily: "Abstract-Groovy",
												textShadowColor: "white",
												textShadowOffset: { width: -1, height: 1 },
												textShadowRadius: 20,
											}}
										>
											{voter.name}
										</Text>
									</View>
								</TouchableOpacity>
								<Image
									style={{
										width: 125,
										height: 120,
										marginTop: 20,
										alignSelf: "center",
									}}
									source={require("../assets/emoticonHappy.png")}
									resizeMode="cover"
								/>
								<TouchableOpacity
									onPress={() =>
										setModalForQuestionsSummary(!modalForQuestionsSummary)
									}
								>
									<View style={modalStyles.resumenPreguntasBtnContainer}>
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
						)}
					</ScrollView>
				)}
			</CustomScrollView>

			{/* Modal to show summary of questions */}
			<Modal
				animationType="slide"
				visible={modalForQuestionsSummary}
				transparent={true}
			>
				<ScrollView contentContainerStyle={modalStyles.modalContainer}>
					<View style={modalStyles.closeBtnContainer}>
						<Text
							onPress={() =>
								setModalForQuestionsSummary(!modalForQuestionsSummary)
							}
							style={modalStyles.closeBtn}
						>
							{gameContext.language === "english" ? "Close" : "Cerrar"}
						</Text>
					</View>
					<ScrollView contentContainerStyle={modalStyles.summaryContainer}>
						<Text style={modalStyles.summaryTitle}>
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
		</ScrollView>
	);
};

export default VotingScreen;
