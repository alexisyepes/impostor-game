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
import { Entypo } from "@expo/vector-icons";
import VotingResults from "../components/VotingResults";
import styles from "../styles/votingScreen";
import ModalQuestionsSummary from "../components/ModalQuestionsSummary";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

const VotingScreen = (props) => {
	const gameContext = useContext(GameContext);
	const [voter, setVoter] = useState("");
	const [showAllPlayers, setShowAllPlayers] = useState(false);
	const [votedFor, setVotedFor] = useState(false);
	const [updateComponent, setUpdateComponent] = useState(0);
	const [errVoter, setErrVoter] = useState(false);
	const [results, setResults] = useState(false);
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
			const liar = gameContext.players.find(player => player.isLiar)
			if(liar && liar.votesReceived === 0) {
				liar.totalScore = liar.score + 50
			}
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
			setMostVoted("It's a tie");
		} else {
			setMostVoted(checkForTies[0]);
		}
	};

	const setVoteConfiguration = () => {
		if (voter.key === votedFor.key) {
			return setErrVoter(true);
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
			setErrVoter(false);
			useForceUpdate();
		}
	};

	const useForceUpdate = () => {
		setUpdateComponent(updateComponent + 1);
		setShowAllPlayers(false);
		setErrVoter(false);
	};

	return (
		<ScrollView contentContainerStyle={styles.votingContainer}>
			<LanguageSwitcher />
			{results ? (
				<VotingResults
					mostVoted={mostVoted}
					goToHomeScreen={() => props.navigation.replace({ routeName: "Home" })}
					goToSetupGameScreen={() =>
						props.navigation.replace({ routeName: "Setup" })
					}
				/>
			) : (
				<ScrollView contentContainerStyle={{ paddingVertical: 20 }}>
					<Text style={styles.votingTitle}>
						{gameContext.language === "english" ? "VOTING TIME" : "VOTACIONES"}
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
									{errVoter && (
										<Text style={styles.error}>{
									    gameContext.language === "english" ? 
										    "You cannot vote for yourself" : 
											"No pudes votar por ti"}</Text>
									)}
									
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
							<ModalQuestionsSummary />
						</View>
					)}
				</ScrollView>
			)}
		</ScrollView>
	);
};

export default VotingScreen;
