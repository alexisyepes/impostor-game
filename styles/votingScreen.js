import { StyleSheet } from "react-native";
import Colors from "../constants/colors";

const styles = StyleSheet.create({
	votingContainer: {
		backgroundColor: "black",
		flex: 1,
		paddingTop: 20,
		alignContent: "center",
	},
	playerContainer: {
		padding: 20,
	},
	votingTitle: {
		textAlign: "center",
		color: Colors.warningLighter,
		fontFamily: "Abstract-Groovy",
		fontSize: 34,
		textShadowColor: "white",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 10,
	},
	votingText: {
		color: "white",
		fontFamily: "nexaRust-Handmade",
		fontSize: 22,
		textAlign: "center",
		textShadowColor: "white",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 20,
	},
	names: {
		fontFamily: "Abstract-Groovy",
		fontSize: 45,
		color: "white",
		textShadowColor: "white",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 10,
		borderRadius: 5,
		textAlign: "center",
		marginVertical: 15,
		backgroundColor: Colors.primary2,
	},
	nextBtnContainer: {
		backgroundColor: Colors.limeGreen,
		borderRadius: 5,
		marginVertical: 15,
		alignSelf: "center",
		paddingHorizontal: 20,
		// width: 200,
	},
	confirmBtn: {
		backgroundColor: Colors.limeGreen,
		borderRadius: 5,
		borderWidth: 2,
		borderColor: "white",
	},
	namesChoicesContainer: {
		marginTop: 10,
		alignSelf: "center",
	},
	votingNamesChoices: {
		color: "white",
		textShadowColor: "white",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 5,
		fontFamily: "Abstract-Groovy",
		fontSize: 26,
		backgroundColor: Colors.primary2,
		width: 200,
		borderRadius: 5,
		textAlign: "center",
	},
	allPlayersContainer: {
		paddingBottom: 20,
	},
	error: {
		color: Colors.warning,
		fontSize: 20,
		textAlign: "center",
		marginVertical: 10,
		fontFamily: "nexaRust-Handmade",
	},
});

export default styles;
