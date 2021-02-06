import React, { useState } from "react";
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
  const [category, setCategory] = useState(props.category);
  const [modalCategory, setModalCategory] = useState(false);

  const confirmCategoryAndStartGame = () => {
    props.setCategory(category);
    props.setScreenToSetupGameScreen();
    props.setModalToStartGameVisible();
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
            COMIDA
          </Text>
        </View>
        <View style={styles.singleBtnContainerAnimal}>
          <FontAwesome5
            onPress={() => toggleModal("animales")}
            // onPress={() => setCategory("animales")}
            name="dog"
            backgroundColor={Colors.animalesBg}
            size={40}
            color="white"
          />
          <Text
            onPress={() => toggleModal("animales")}
            // onPress={() => setCategory("animales")}
            style={styles.textUnderBtns}
          >
            ANIMALES
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.singleBtnContainerRopa}>
          <Ionicons
            onPress={() => toggleModal("ropa")}
            name="shirt"
            size={40}
            color="white"
            backgroundColor={Colors.ropaBg}
          />
          <Text
            onPress={() => toggleModal("ropa")}
            style={styles.textUnderBtns}
          >
            ROPA
          </Text>
        </View>
        <View style={styles.singleBtnContainerLugares}>
          <MaterialIcons
            onPress={() => toggleModal("lugares")}
            name="place"
            size={40}
            color="white"
            backgroundColor={Colors.lugaresBg}
          />
          <Text
            onPress={() => toggleModal("lugares")}
            style={styles.textUnderBtns}
          >
            LUGARES
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.singleBtnContainerDeportes}>
          <MaterialIcons
            onPress={() => toggleModal("deportes")}
            name="sports-soccer"
            size={40}
            color="white"
            backgroundColor={Colors.deportesBg}
          />
          <Text
            onPress={() => toggleModal("deportes")}
            style={styles.textUnderBtns}
          >
            DEPORTES
          </Text>
        </View>
        <View style={styles.singleBtnContainerFrutas}>
          <FontAwesome5
            color="white"
            size={40}
            onPress={() => toggleModal("frutas")}
            name="apple-alt"
            backgroundColor={Colors.frutasBg}
          />
          <Text
            onPress={() => toggleModal("frutas")}
            style={styles.textUnderBtns}
          >
            FRUTAS
          </Text>
        </View>
      </View>

      <Modal animationType="slide" transparent={true} visible={modalCategory}>
        <View style={{ alignItems: "center" }}>
          <View
            style={{
              ...styles.modalContainer,
              backgroundColor:
                category === "animales"
                  ? Colors.animalesBg
                  : category === "comida"
                  ? Colors.comidaBg
                  : category === "ropa"
                  ? Colors.ropaBg
                  : category === "lugares"
                  ? Colors.lugaresBg
                  : category === "deportes"
                  ? Colors.deportesBg
                  : Colors.frutasBg,
            }}
          >
            <View style={styles.closeBtnContainer}>
              <Text
                onPress={() => setModalCategory(false)}
                style={styles.closeBtn}
              >
                Cerrar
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
                  title="Confirmar"
                />
              </View>
            ) : null}
            {category === "animales" ? (
              <AnimalesInfo />
            ) : category === "comida" ? (
              <ComidaInfo />
            ) : category === "ropa" ? (
              <RopaInfo />
            ) : category === "lugares" ? (
              <LugaresInfo />
            ) : category === "deportes" ? (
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
