import React, { useState, useContext } from "react";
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
	const [category, setCategory] = useState(gameContext.category);
	const [modalCategory, setModalCategory] = useState(false);

	const confirmCategoryAndStartGame = () => {
		gameContext.setCategory(category);
		props.backToSetupScreen();
		// gameContext.setScreenToSetupGameScreen();
		gameContext.setModalToStartGameVisible();
	};

	const toggleModal = (category) => {
		setModalCategory(!modalCategory);
		setCategory(category);
	};

	return (
		<View style={styles.mainContainer}>
			<View style={styles.buttonContainer}>
				<TouchableOpacity
					onPress={() =>
						toggleModal(gameContext.language === "english" ? "food" : "comida")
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
							gameContext.language === "english" ? "animals" : "animales"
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
							gameContext.language === "english" ? "clothing" : "ropa"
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
							gameContext.language === "english" ? "countries" : "países"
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
							gameContext.language === "english" ? "sports" : "deportes"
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
							gameContext.language === "english" ? "fruits" : "frutas"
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
						category === "animales" || category === "animals"
							? require("../assets/animalsBg.png")
							: category === "comida" || category === "food"
							? require("../assets/foodBg.png")
							: category === "ropa" || category === "clothing"
							? require("../assets/clothingBg.png")
							: category === "países" || category === "countries"
							? require("../assets/countriesBg.png")
							: category === "deportes" || category === "sports"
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
									<Text
										style={{
											color: Colors.primary2,
											marginRight: 10,
											fontSize: 20,
											fontFamily: "nexaRust-Sans",
										}}
									>
										{category.toUpperCase()}
									</Text>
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
							{category === "animales" || category === "animals" ? (
								<AnimalesInfo />
							) : category === "comida" || category === "food" ? (
								<ComidaInfo />
							) : category === "ropa" || category === "clothing" ? (
								<RopaInfo />
							) : category === "países" || category === "countries" ? (
								<LugaresInfo />
							) : category === "deportes" || category === "sports" ? (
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
