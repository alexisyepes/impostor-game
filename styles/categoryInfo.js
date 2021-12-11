import { StyleSheet } from "react-native";
// import Colors from "../constants/colors";

const styles = StyleSheet.create({
	container: {
		padding: 20,
		backgroundColor: "rgba(0, 0, 0, 0.16)",
		paddingBottom: "100%",
	},
	title: {
		fontSize: 34,
		color: "white",
		fontFamily: "Abstract-Groovy",
		textShadowColor: "black",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 15,
	},
	text: {
		fontSize: 23,
		color: "white",
		textShadowColor: "black",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 15,
		textAlign: "center",
		fontFamily: "nexaRust-Sans",
	},
});

export default styles;
