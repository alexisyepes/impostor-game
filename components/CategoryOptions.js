import React, { useState, useContext } from "react";
import { GameContext } from "../context/PlayerContext";
import { Text, View, Button, Modal } from "react-native";
import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import styles from "../styles/categoryOptions";
import Colors from "../constants/colors";
import AnimalesInfo from "../components/CategoryInfo/Animales";
import ComidaInfo from "../components/CategoryInfo/Comida";
import RopaInfo from "../components/CategoryInfo/Ropa";
import LugaresInfo from "../components/CategoryInfo/Lugares";
import DeportesInfo from "../components/CategoryInfo/Deportes";
import FrutasInfo from "../components/CategoryInfo/Frutas";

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
        <View style={styles.singleBtnContainerComida}>
          <FontAwesome5
            onPress={() => toggleModal("comida")}
            name="pizza-slice"
            size={40}
            color="white"
            backgroundColor={Colors.comidaBg}
          />

          <Text
            onPress={() => toggleModal("comida")}
            style={styles.textUnderBtns}
          >
            {gameContext.language === "english" ? "FOOD" : "COMIDA"}
          </Text>
        </View>
        <View style={styles.singleBtnContainerAnimal}>
          <FontAwesome5
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "animals" : "animales"
              )
            }
            name="dog"
            backgroundColor={Colors.animalesBg}
            size={40}
            color="white"
          />
          <Text
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "animals" : "animales"
              )
            }
            style={styles.textUnderBtns}
          >
            {gameContext.language === "english" ? "ANIMALS" : "ANIMALES"}
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.singleBtnContainerRopa}>
          <Ionicons
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "clothing" : "ropa"
              )
            }
            name="shirt"
            size={40}
            color="white"
            backgroundColor={Colors.ropaBg}
          />
          <Text
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "clothing" : "ropa"
              )
            }
            style={styles.textUnderBtns}
          >
            {gameContext.language === "english" ? "CLOTHING" : "ROPA"}
          </Text>
        </View>
        <View style={styles.singleBtnContainerLugares}>
          <Ionicons
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "countries" : "países"
              )
            }
            name="earth"
            size={40}
            color="white"
            backgroundColor={Colors.lugaresBg}
          />
          <Text
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "countries" : "países"
              )
            }
            style={styles.textUnderBtns}
          >
            {gameContext.language === "english" ? "COUNTRIES" : "PAISES"}
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.singleBtnContainerDeportes}>
          <MaterialIcons
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "sports" : "deportes"
              )
            }
            name="sports-soccer"
            size={40}
            color="white"
            backgroundColor={Colors.deportesBg}
          />
          <Text
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "sports" : "deportes"
              )
            }
            style={styles.textUnderBtns}
          >
            {gameContext.language === "english" ? "SPORTS" : "DEPORTES"}
          </Text>
        </View>
        <View style={styles.singleBtnContainerFrutas}>
          <FontAwesome5
            color="white"
            size={40}
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "fruits" : "frutas"
              )
            }
            name="apple-alt"
            backgroundColor={Colors.frutasBg}
          />
          <Text
            onPress={() =>
              toggleModal(
                gameContext.language === "english" ? "fruits" : "frutas"
              )
            }
            style={styles.textUnderBtns}
          >
            {gameContext.language === "english" ? "FRUITS" : "FRUTAS"}
          </Text>
        </View>
      </View>

      <Modal animationType="slide" transparent={true} visible={modalCategory}>
        <View style={{ alignItems: "center" }}>
          <View
            style={{
              ...styles.modalContainer,
              backgroundColor:
                category === "animales" || category === "animals"
                  ? Colors.animalesBg
                  : category === "comida" || category === "food"
                  ? Colors.comidaBg
                  : category === "ropa" || category === "clothing"
                  ? Colors.ropaBg
                  : category === "países" || category === "countries"
                  ? Colors.lugaresBg
                  : category === "deportes" || category === "sports"
                  ? Colors.deportesBg
                  : Colors.frutasBg,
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
                    gameContext.language === "english" ? "Confirm" : "Confirmar"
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
      </Modal>
    </View>
  );
};

export default CategoryOptions;
