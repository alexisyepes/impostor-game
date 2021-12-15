import React, { useContext, useState, useEffect } from "react";
import { GameContext } from "../context/PlayerContext";
import {
	StyleSheet,
	Text,
	View,
	Button,
	Image,
	TouchableOpacity,
} from "react-native";
import StartGameButton from "../components/StartGameButton";
import Colors from "../constants/colors";
import { Video } from "expo-av";
import FadeInView from "../components/FadeInView";
import { Entypo } from "@expo/vector-icons";

export default function HomeScreen(props) {
	const gameContext = useContext(GameContext);
	const [openLanguageOptions, setOpenLanguageOptions] = useState(false);

	return (
		<View style={styles.container}>
			<View style={{ flex: 1, justifyContent: "center", borderRadius: 250 }}>
				<Video
					style={{
						zIndex: 1,
						width: 600,
						height: 300,
						borderRadius: 250,
					}}
					shouldPlay
					source={require("../assets/handMoving.mp4")}
					isLooping
					resizeMode="cover"
					rate={1.0}
				/>
			</View>
			<Text style={styles.fontHeading}>Impostor</Text>

			<View style={{ marginTop: 20, zIndex: 2 }}>
				<StartGameButton
					bgColor={Colors.primary2}
					onPressProp={() => {
						props.navigation.replace({ routeName: "Setup" });
						setOpenLanguageOptions(false);
					}}
				>
					{gameContext.language === "english" ? "Play" : "Jugar"}
				</StartGameButton>
				<StartGameButton
					onPressProp={() => {
						props.navigation.navigate({ routeName: "HowToPlay" });
						setOpenLanguageOptions(false);
					}}
					bgColor={"orange"}
				>
					{gameContext.language === "english"
						? "How to play"
						: "Como se juega?"}
				</StartGameButton>
				<StartGameButton
					bgColor={Colors.comidaBg}
					onPressProp={() => setOpenLanguageOptions(!openLanguageOptions)}
				>
					{gameContext.language === "english" ? "Language" : "Idioma"}
					{!openLanguageOptions ? (
						<Entypo name="chevron-small-down" size={24} color="black" />
					) : (
						<Entypo name="chevron-small-up" size={24} color="black" />
					)}
				</StartGameButton>
				{openLanguageOptions ? (
					<FadeInView duration={1000}>
						<View>
							<TouchableOpacity
								onPress={() => {
									gameContext.setLanguage("english");
									setOpenLanguageOptions(false);
								}}
								style={styles.buttonWrapper}
							>
								<Text>ENGLISH</Text>
								<Image
									style={styles.image}
									source={require("../assets/uk.png")}
									resizeMode="cover"
								/>
							</TouchableOpacity>
						</View>
						<View style={{ marginTop: 3 }}>
							<TouchableOpacity
								onPress={() => {
									gameContext.setLanguage("spanish");
									setOpenLanguageOptions(false);
								}}
								style={styles.buttonWrapper}
							>
								<Text>SPANISH</Text>
								<Image
									style={styles.image}
									source={require("../assets/spain.png")}
									resizeMode="cover"
								/>
							</TouchableOpacity>
						</View>
					</FadeInView>
				) : null}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: Colors.background,
		alignItems: "center",
		justifyContent: "center",
		padding: 20,
		zIndex: 2,
	},
	fontHeading: {
		color: "white",
		fontSize: 34,
		textAlign: "center",
		marginTop: -30,
		// fontWeight: "bold",
		zIndex: 2,
		fontFamily: "Abstract-Groovy",
		textShadowColor: "white",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 15,
	},
	image: {
		marginLeft: 10,
		width: 26,
		height: 21,
	},
	buttonWrapper: {
		borderRadius: 4,
		backgroundColor: "beige",
		height: 30,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
	},
});
