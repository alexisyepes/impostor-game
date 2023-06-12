import React, { useState, useContext, useEffect } from "react";
import { GameContext } from "../context/PlayerContext";
import {
	Text,
	View,
	Button,
	Modal,
	ImageBackground,
	TouchableOpacity,
} from "react-native";
import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import styles from "../styles/categoryOptions";
import Colors from "../constants/colors";
import AnimalesInfo from "../components/CategoryInfo/Animales";
import ComidaInfo from "../components/CategoryInfo/Comida";
import RopaInfo from "../components/CategoryInfo/Ropa";
import LugaresInfo from "../components/CategoryInfo/Lugares";
import DeportesInfo from "../components/CategoryInfo/Deportes";
import FrutasInfo from "../components/CategoryInfo/Frutas";
import { LanguageSwitcher } from "./LanguageSwitcher";

const CategoryOptions = (props) => {
	const gameContext = useContext(GameContext);
	const [category, setCategory] = useState({ language: {
		english: "food",
		spanish: "comida"
	}});
	const [modalCategory, setModalCategory] = useState(false);

	useEffect(() => {
		console.log("category", category)
	}, [category])
	useEffect(() => {
		if(gameContext.category) {
			setCategory(gameContext.category)
		}
	}, [])

	const confirmCategoryAndStartGame = () => {
		gameContext.setCategory(category);
		props.backToSetupScreen();
		// gameContext.setScreenToSetupGameScreen();
		gameContext.setModalToStartGameVisible();
	};

	const toggleModal = (category) => {
		setCategory(category);
		setModalCategory(!modalCategory);
	};

	return (
		<View style={styles.mainContainer}>
			<View style={styles.buttonContainer}>
				<TouchableOpacity
					onPress={() =>
						toggleModal(
							{
								language: {
									english: "food",
									spanish: "comida"
								}
							}
						)
					}
					style={styles.singleBtnContainerComida}
				>
					<FontAwesome5
						name="pizza-slice"
						size={40}
						color="white"
						backgroundColor={Colors.comidaBg}
					/>

					<Text style={styles.textUnderBtns}>
						{gameContext.language === "english" ? "FOOD" : "COMIDA"}
					</Text>
				</TouchableOpacity>
				<TouchableOpacity
					onPress={() =>
						toggleModal(
							{
								language: {
									english: "animals",
									spanish: "animales"
								}
							}
						)
					}
					style={styles.singleBtnContainerAnimal}
				>
					<FontAwesome5
						name="dog"
						backgroundColor={Colors.animalesBg}
						size={40}
						color="white"
					/>
					<Text style={styles.textUnderBtns}>
						{gameContext.language === "english" ? "ANIMALS" : "ANIMALES"}
					</Text>
				</TouchableOpacity>
			</View>

			<View style={styles.buttonContainer}>
				<TouchableOpacity
					onPress={() =>
						toggleModal(
							{
								language: {
									english: "clothing",
									spanish: "ropa"
								}
							}
						)
					}
					style={styles.singleBtnContainerRopa}
				>
					<Ionicons
						name="shirt"
						size={40}
						color="white"
						backgroundColor={Colors.ropaBg}
					/>
					<Text style={styles.textUnderBtns}>
						{gameContext.language === "english" ? "CLOTHING" : "ROPA"}
					</Text>
				</TouchableOpacity>
				<TouchableOpacity
					onPress={() =>
						toggleModal(
							{
								language: {
									english: "countries",
									spanish: "países"
								}
							}
						)
					}
					style={styles.singleBtnContainerLugares}
				>
					<Ionicons
						name="earth"
						size={40}
						color="white"
						backgroundColor={Colors.lugaresBg}
					/>
					<Text style={styles.textUnderBtns}>
						{gameContext.language === "english" ? "COUNTRIES" : "PAISES"}
					</Text>
				</TouchableOpacity>
			</View>

			<View style={styles.buttonContainer}>
				<TouchableOpacity
					onPress={() =>
						toggleModal(
							{
								language: {
									english: "sports",
									spanish: "deportes"
								}
							}
						)
					}
					style={styles.singleBtnContainerDeportes}
				>
					<MaterialIcons
						name="sports-soccer"
						size={40}
						color="white"
						backgroundColor={Colors.deportesBg}
					/>
					<Text style={styles.textUnderBtns}>
						{gameContext.language === "english" ? "SPORTS" : "DEPORTES"}
					</Text>
				</TouchableOpacity>
				<TouchableOpacity
					onPress={() =>
						toggleModal(
							{
								language: {
									english: "fruits",
									spanish: "frutas"
								}
							}
						)
					}
					style={styles.singleBtnContainerFrutas}
				>
					<FontAwesome5
						color="white"
						size={40}
						name="apple-alt"
						backgroundColor={Colors.frutasBg}
					/>
					<Text style={styles.textUnderBtns}>
						{gameContext.language === "english" ? "FRUITS" : "FRUTAS"}
					</Text>
				</TouchableOpacity>
			</View>

			<Modal
				useNativeDriver={true}
				animationType="slide"
				transparent={true}
				visible={modalCategory}
			>
				<ImageBackground
					source={
						category.language.spanish === "animales" || category.language.english === "animals"
							? require("../assets/animalsBg.png")
							: category.language.spanish === "comida" || category.language.english === "food"
							? require("../assets/foodBg.png")
							: category.language.spanish === "ropa" || category.language.english === "clothing"
							? require("../assets/clothingBg.png")
							: category.language.spanish === "países" || category.language.english === "countries"
							? require("../assets/countriesBg.png")
							: category.language.spanish === "deportes" || category.language.english === "sports"
							? require("../assets/sportsBg.png")
							: require("../assets/fruitsBg.png")
					}
					style={{ flex: 1, resizeMode: "cover" }}
				>
					<LanguageSwitcher />
					<View style={{ alignItems: "center" }}>
						<View
							style={{
								...styles.modalContainer,
							}}
						>
							<View style={styles.closeBtnContainer}>
								<Text
									onPress={() => setModalCategory(false)}
									style={styles.closeBtn}
								>
									{gameContext.language === "english" ? "Close" : "Cerrar"}
								</Text>
							</View>
							{category !== "" ? (
								<View style={styles.categoryContainer}>
									{/* <Text
										style={{
											color: Colors.primary2,
											marginRight: 10,
											fontSize: 20,
											fontFamily: "nexaRust-Sans",
										}}
									>
										{category.toUpperCase()}
									</Text> */}
									<Button
										onPress={confirmCategoryAndStartGame}
										color={Colors.primary2}
										title={
											gameContext.language === "english"
												? "Confirm"
												: "Confirmar"
										}
									/>
								</View>
							) : null}
							{category.language.spanish === "animales" || category.language.english === "animals" ? (
								<AnimalesInfo />
							) : category.language.spanish === "comida" || category.language.english === "food" ? (
								<ComidaInfo />
							) : category.language.spanish === "ropa" || category.language.english === "clothing" ? (
								<RopaInfo />
							) : category.language.spanish === "países" || category.language.english === "countries" ? (
								<LugaresInfo />
							) : category.language.spanish === "deportes" || category.language.english === "sports" ? (
								<DeportesInfo />
							) : (
								<FrutasInfo />
							)}
						</View>
					</View>
				</ImageBackground>
			</Modal>
		</View>
	);
};

export default CategoryOptions;
