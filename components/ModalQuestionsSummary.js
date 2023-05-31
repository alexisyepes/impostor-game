import React, { useContext, useState } from "react";
import { View, ScrollView, Text, TouchableOpacity, Modal } from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import modalStyles from "../styles/questionsScreen";
import { FontAwesome5 } from "@expo/vector-icons";

const ModalQuestionsSummary = () => {
	const gameContext = useContext(GameContext);
	const [modalForQuestionsSummary, setModalForQuestionsSummary] =
		useState(false);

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
		<>
			<TouchableOpacity
				onPress={() => setModalForQuestionsSummary(!modalForQuestionsSummary)}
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
						<FontAwesome5 name="question-circle" size={20} color="white" />
					</Text>
				</View>
			</TouchableOpacity>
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
		</>
	);
};

export default ModalQuestionsSummary;
