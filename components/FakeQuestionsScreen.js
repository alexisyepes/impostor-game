import React from "react";
import { Text, View, TouchableHighlight } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const FakeQuestionsScreen = ({
	styles,
	setShowFakeQuestionScreen,
	language,
	question,
}) => {
	return (
		<>
			<View style={styles.backBtnWrapper}>
				<TouchableHighlight onPress={() => setShowFakeQuestionScreen(false)}>
					<FontAwesome5
						name="angle-double-right"
						size={35}
						color="white"
						// backgroundColor={"yellow"}
					/>
				</TouchableHighlight>
			</View>
			<View style={styles.questionContainer}>
				<Text style={styles.names}>{question.asker}</Text>
				<Text style={styles.namesAndQuestions}>
					{language === "english" ? "was" : "le preguntó"}
				</Text>
				<Text style={styles.namesAndQuestions}>
					{language === "english" ? "asking" : "a"}
				</Text>
				<Text style={styles.names}>{question.answerer}</Text>
				<Text style={styles.question}>{language === "english" ? question.questionToAsk.english : question.questionToAsk.spanish}</Text>
				<Text>{"\n"}</Text>
				<FontAwesome5 name="question-circle" size={220} color="#1e5962" />
			</View>
		</>
	);
};

export default FakeQuestionsScreen;
