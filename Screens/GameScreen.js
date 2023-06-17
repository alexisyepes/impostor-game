import React, { useState, useEffect, useReducer, useContext } from "react";
import {
	View,
	Text,
	ScrollView,
	Image,
	ImageBackground,
	Modal,
	TouchableOpacity,
	BackHandler,
	Platform,
} from "react-native";
import Colors from "../constants/colors";
import { GameContext } from "../context/PlayerContext";
import QuestionsScreen from "../Screens/QuestionsScreen";
import { Entypo } from "@expo/vector-icons";
import styles from "../styles/gameScreen";
import FadeInView from "../components/FadeInView";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

const GameScreen = (props) => {
	const gameContext = useContext(GameContext);
	const [revealHiddenTrue, setRevealHiddenTrue] = useState(false);
	const [playerToSeeSecret, setPlayerToSeeSecret] = useState({});
	const [updateComponent, setUpdateComponent] = useState(0);
	const [showQuestions, setShowQuestions] = useState(false);
	const [modalSecret, setModalSecret] = useState(false);

	useEffect(() => {
		const backHandler = BackHandler.addEventListener(
			"hardwareBackPress",
			() => true
		);
		return () => backHandler.remove();
	}, []);

	useEffect(() => {
		const filteredPlayers = gameContext.players.filter(
			(player) => !player.hasSeenSecret
		);
		if (filteredPlayers.length === 0) {
			return setShowQuestions(true);
		} else {
			findPlayerRandomly();
		}
	}, [gameContext.players, updateComponent]);

	const findPlayerRandomly = () => {
		const filteredPlayers = gameContext.players.filter(
			(player) => !player.hasSeenSecret
		);
		let randomPlayer =
			filteredPlayers[Math.floor(Math.random() * filteredPlayers.length)];
		setPlayerToSeeSecret(randomPlayer);
	};

	const useForceUpdate = () => {
		setUpdateComponent(updateComponent + 1);
	};

	const updatePlayerToChangeSecret = () => {
		let playerToUpdate = gameContext.players.find(
			(player) => player.key === playerToSeeSecret.key
		);

		playerToUpdate.hasSeenSecret = true;
		setModalSecret(false);
		setRevealHiddenTrue(false);

		useForceUpdate();
	};

	const openModal = () => {
		setModalSecret(true);
		setRevealHiddenTrue(true);
	};

	return (
		<ScrollView contentContainerStyle={styles.container}>
			<ImageBackground
				source={require("../assets/spy.jpg")}
				style={{ flex: 1, resizeMode: "stretch" }}
			>
				{Platform.OS === "android" && <View style={{ height: 20 }}></View>}
				<LanguageSwitcher />
				{!showQuestions ? (
					<ScrollView>
						<Text style={styles.fontHeading}>
							{gameContext.language === "english"
								? "Hide this screen"
								: "Oculta la pantalla"}
						</Text>
						{
							<View style={styles.trueContainer} key={playerToSeeSecret.key}>
								<Image
									style={{
										...styles.image,
										width: 185,
										height: 125,
									}}
									source={require("../assets/emoticonShh.png")}
									resizeMode="cover"
								/>
								<FadeInView duration={1500}>
									<Text style={styles.fontHeadingSecond}>
										{gameContext.language === "english"
											? "Tap the green button if you are"
											: "Toca el boton verde si tu eres"}
									</Text>
								</FadeInView>
								<View style={{ alignItems: "center" }}>
									<Entypo
										name="arrow-bold-down"
										size={32}
										color={Colors.lightBlue}
									/>
								</View>
								<FadeInView duration={5000}>
									<Text style={styles.fontHeadingSecondName}>
										{playerToSeeSecret.name}
									</Text>
								</FadeInView>
								<View style={{ marginTop: 10, alignSelf: "center" }}>
									<TouchableOpacity onPress={openModal}>
										<View style={styles.btnContainerContinue}>
											<Text
												style={{
													color: "black",
													fontSize: 20,
													fontWeight: "bold",
													padding: 5,
												}}
											>
												{gameContext.language === "english"
													? "Reveal secret"
													: "Mostrar Secreto"}
											</Text>
										</View>
									</TouchableOpacity>
								</View>

								<Modal
									animationType="fade"
									transparent={true}
									visible={modalSecret}
								>
									<LanguageSwitcher />
									{revealHiddenTrue ? (
										<View style={styles.modalContainer}>
											<View
												style={{
													...styles.infoModalTextContainer,
													backgroundColor: Colors.primary2,
												}}
											>
												<Text style={styles.categoryTitle}>
													{gameContext.language === "english"
														? "Category\n"
														: "Categoría\n"}
													{gameContext.language === "english"
														? gameContext.category.language.english.toUpperCase()
														: gameContext.category.language.spanish.toUpperCase()}
												</Text>
											</View>
											<View
												style={{
													...styles.infoModalTextContainer,
													backgroundColor: Colors.primary2,
												}}
											>
												<Text style={styles.categoryTitle}>
													{gameContext.language === "english"
														? "Player\n"
														: "Jugador\n"}
													<Text style={{ fontSize: 30 }}>
														{playerToSeeSecret.name.toUpperCase()}
													</Text>
												</Text>
											</View>
											<View>
												{playerToSeeSecret.isLiar ? (
													<View>
														<Image
															style={{
																alignSelf: "center",
																width: 105,
																height: 105,
															}}
															source={require("../assets/emoticonShh.png")}
														/>
														<FadeInView duration={5000}>
															<Text
																style={{
																	color: "yellow",
																	fontFamily: "Abstract-Groovy",
																	fontSize: 26,
																	width: 300,
																	textAlign: "center",
																	alignSelf: "center",
																	textShadowColor: "white",
																	textShadowOffset: { width: -1, height: 1 },
																	textShadowRadius: 10,
																}}
															>
																{gameContext.language === "english"
																	? "You are the Impostor, pretend that you know what the secret is!"
																	: "Tu eres el impostor, actua como si supieras!"}
															</Text>
														</FadeInView>
													</View>
												) : (
													<View>
														<Image
															style={{
																alignSelf: "center",
																width: 105,
																height: 105,
															}}
															source={require("../assets/emoticonShh.png")}
														/>
														<Text
															style={{
																color: "white",
																fontFamily: "Abstract-Groovy",
																fontSize: 26,
																width: 300,
																textAlign: "center",
																alignSelf: "center",
																marginTop: 20,
																textShadowColor: "white",
																textShadowOffset: { width: -1, height: 1 },
																textShadowRadius: 10,
															}}
														>
															{gameContext.language === "english"
																? "The Secret is"
																: "El secreto es"}
														</Text>
														<View style={{ alignItems: "center" }}>
															<Entypo
																name="arrow-bold-down"
																size={32}
																color={Colors.lightBlue}
															/>
														</View>
														<Image
															style={{
																marginTop: 0,
																width: 140,
																height: 100,
																alignSelf: "center",
																borderRadius: 3,
															}}
															source={{ uri: gameContext.secretImg }}
															onError={() => console.log("No image")}
														/>
														<FadeInView duration={7000}>
															<Text
																style={{
																	color: "yellow",
																	fontFamily: "Abstract-Groovy",
																	fontSize: 38,
																	width: 300,
																	textAlign: "center",
																	alignSelf: "center",
																	marginTop: 10,
																	textShadowColor: "white",
																	textShadowOffset: { width: -1, height: 3 },
																	textShadowRadius: 10,
																}}
															>
																{gameContext.hiddenTrue.toUpperCase()}
															</Text>
														</FadeInView>
													</View>
												)}
											</View>
											<View
												style={{
													alignSelf: "center",
												}}
											>
												<View style={{ marginTop: 10, paddingBottom: 30 }}>
													<TouchableOpacity
														onPress={updatePlayerToChangeSecret}
													>
														<View style={styles.btnContainerContinue}>
															<Text
																style={{
																	color: "black",
																	fontSize: 20,
																	fontWeight: "bold",
																	padding: 5,
																}}
															>
																{gameContext.language === "english"
																	? "Continue"
																	: "Toca para continuar"}
															</Text>
														</View>
													</TouchableOpacity>
												</View>
											</View>
										</View>
									) : null}
								</Modal>
							</View>
						}
					</ScrollView>
				) : (
					<QuestionsScreen
						goToVotingScreen={() =>
							props.navigation.replace({ routeName: "Voting" })
						}
					/>
				)}
			</ImageBackground>
		</ScrollView>
	);
};

export default GameScreen;
