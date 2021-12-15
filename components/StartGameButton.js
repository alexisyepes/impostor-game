import React from "react";
import { Text, View, StyleSheet, TouchableOpacity, Image } from "react-native";
import Colors from "../constants/colors";

const MainButton = (props) => {
	return (
		<TouchableOpacity onPress={props.onPressProp}>
			<View
				style={{ ...styles.button, backgroundColor: props.bgColor }}
				onPress={props.onPressProp}
			>
				<Text style={styles.textOnButton}>{props.children}</Text>
				{props.imagePath ? props.imagePath : null}
			</View>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	button: {
		paddingVertical: 12,
		paddingHorizontal: 30,
		borderRadius: 7,
		padding: 10,
		alignItems: "center",
		marginVertical: 5,
		shadowColor: "yellow",
		shadowOffset: {
			width: 0,
			height: 8,
		},
		shadowOpacity: 0.44,
		shadowRadius: 10.32,
		elevation: 16,
	},
	textOnButton: {
		color: "white",
		fontSize: 24,
		fontFamily: "Abstract-Groovy",
		textShadowColor: "white",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 7,
	},
});

export default MainButton;
