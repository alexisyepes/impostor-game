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
						color="yellow"
						backgroundColor={"yellow"}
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
				<Text style={styles.question}>{question.questionToAsk}</Text>
				<Text>{"\n"}</Text>
				<FontAwesome5
					name="question-circle"
					size={220}
					color="rgb(39, 27, 72)"
				/>
			</View>
		</>
	);
};

export default FakeQuestionsScreen;
