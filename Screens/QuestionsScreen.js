import React, { useContext, useState, useEffect } from "react";
import {
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
} from "react-native";
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";
import QuestionsAnimales from "../constants/questions/animales";
import QuestionsComida from "../constants/questions/comida";
import QuestionsDeportes from "../constants/questions/deportes";
import QuestionsLugares from "../constants/questions/lugares";
import QuestionsRopa from "../constants/questions/ropa";
import CountDown from "../components/CountDown";
import styles from "../styles/questionsScreen";

const QuestionsScreen = (props) => {
  const gameContext = useContext(GameContext);
  const [startAsking, setStartAsking] = useState(false);
  const [happyWithAnswer, setHappyWithAnswer] = useState(false);
  const [asker, setAsker] = useState({});
  const [answerer, setAnswerer] = useState({});
  const [noMoreQuestions, setNoMoreQuestions] = useState("");
  const [questionToAsk, setQuestionToAsk] = useState("");
  const [updateComponent, setUpdateComponent] = useState(0);
  const [summary, setSummary] = useState([]);
  const [modalToShowSummary, setModalToShowSummary] = useState(false);

  useEffect(() => {
    checkForAsker();
    checkForAnswerer();

    let questionsSetTo;

    if (!asker && !answerer) {
      const lastCheckAsker = gameContext.players.filter(
        (randomPlayer) => !randomPlayer.hasAsked
      );
      const lastCheckAnswerer = gameContext.players.filter(
        (randomPlayer) => !randomPlayer.hasAsked
      );
      if (lastCheckAsker.length) {
        checkForAsker();
      } else if (lastCheckAnswerer) {
        checkForAnswerer();
      }
      return setNoMoreQuestions("ready");
    }

    //define category
    switch (gameContext.category) {
      case "animales":
        questionsSetTo = QuestionsAnimales;
        break;
      case "comida":
        questionsSetTo = QuestionsComida;
        break;
      case "ropa":
        questionsSetTo = QuestionsRopa;
        break;
      case "países":
        questionsSetTo = QuestionsLugares;
        break;
      case "deportes":
        questionsSetTo = QuestionsDeportes;
        break;
      case "frutas":
        questionsSetTo = QuestionsComida;
        break;
      default:
        questionsSetTo = "animales";
    }

    setQuestionToAsk(
      questionsSetTo[Math.floor(Math.random() * questionsSetTo.length)]
    );

    return () => {
      console.log("ready");
      // console.log(summary);
    };
  }, [gameContext.players, asker, updateComponent, summary]);

  const checkForAsker = () => {
    const randomAskerArr = gameContext.players.filter(
      (randomPlayer) => !randomPlayer.hasAsked && !randomPlayer.wasAsked
    );
    const secondCheckForAnswerers = gameContext.players.filter(
      (randomPlayer) => !randomPlayer.hasAsked
    );

    const filteredRandomAsker =
      randomAskerArr.length > 0
        ? randomAskerArr[Math.floor(Math.random() * randomAskerArr.length)]
        : secondCheckForAnswerers[
            Math.floor(Math.random() * secondCheckForAnswerers.length)
          ];

    return setAsker(filteredRandomAsker);
  };

  const checkForAnswerer = () => {
    const randomAnswererArr = gameContext.players.filter(
      (randomPlayer) => !randomPlayer.wasAsked && randomPlayer.key !== asker.key
    );
    const filteredRandomAnswerer =
      randomAnswererArr[Math.floor(Math.random() * randomAnswererArr.length)];
    return setAnswerer(filteredRandomAnswerer);
  };

  const useForceUpdate = () => {
    setUpdateComponent(updateComponent + 1);
  };

  const updatePlayersAskStatus = () => {
    const summaryOfQuestionsAndPlayers = {
      key: Math.random().toString(),
      asker: asker.name,
      answerer: answerer.name,
      questionToAsk,
    };

    setSummary([...summary, summaryOfQuestionsAndPlayers]);

    let askerToUpdate = gameContext.players.find(
      (player) => player.key === asker.key
    );
    askerToUpdate.hasAsked = true;
    let answererToUpdate = gameContext.players.find(
      (player) => player.key === answerer.key
    );
    answererToUpdate.wasAsked = true;
    setHappyWithAnswer(!happyWithAnswer);

    useForceUpdate();
  };

  const setNextQuestionToShowButton = () => {
    setHappyWithAnswer(!happyWithAnswer);
  };

  const toggleModalToShowSummary = () => {
    setModalToShowSummary(!modalToShowSummary);
  };

  const summaryOfQuestionsList =
    summary.length > 0 ? (
      summary.map((summaryObj) => {
        return (
          <View
            style={{
              marginVertical: 2,
              borderRadius: 5,
              padding: 10,
              backgroundColor: Colors.backgroundDarkest,
            }}
            key={summaryObj.key}
          >
            <Text style={{ color: "white" }}>
              <Text style={{ color: "yellow", fontWeight: "700" }}>
                {summaryObj.asker}
              </Text>{" "}
              preguntó a{" "}
              <Text style={{ color: Colors.limeGreen, fontWeight: "700" }}>
                {summaryObj.answerer}
              </Text>
            </Text>
            <Text style={{ color: "white" }}>
              Pregunta: {summaryObj.questionToAsk}
            </Text>
            <View
              style={{
                borderBottomColor: "white",
                borderBottomWidth: 1,
              }}
            />
          </View>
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
          No se han hecho preguntas todavía
        </Text>
      </View>
    );

  return (
    <View style={styles.container}>
      {!startAsking ? (
        <View style={{ marginVertical: 200 }}>
          <Image
            style={{
              marginBottom: 20,
              width: 200,
              height: 125,
              alignSelf: "center",
            }}
            source={require("../assets/emoticonConfused.png")}
            resizeMode="cover"
          />
          <TouchableOpacity onPress={() => setStartAsking(true)}>
            <View style={styles.nextBtnContainer}>
              <Text
                style={{
                  color: "black",
                  fontSize: 24,
                  fontFamily: "nexaRust-Slab",
                  padding: 5,
                  textAlign: "center",
                }}
              >
                EMPEZAR
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.questionContainer}>
          {noMoreQuestions === "ready" ? (
            <View>
              <Text style={styles.title}>Tiempo para debatir</Text>
              <CountDown />
              <TouchableOpacity onPress={gameContext.setScreenToVotingScreen}>
                <View style={styles.nextBtnContainer}>
                  <Text
                    style={{
                      color: "black",
                      fontSize: 24,
                      // fontWeight: "bold",
                      padding: 5,
                      textAlign: "center",
                      fontFamily: "nexaRust-Handmade",
                    }}
                  >
                    Estamos listos para Votar
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={toggleModalToShowSummary}>
                <View style={styles.resumenPreguntasBtnContainer}>
                  <Text
                    style={{
                      color: "white",
                      fontSize: 14,
                      fontFamily: "nexaRust-Handmade",
                      padding: 5,
                      textAlign: "center",
                    }}
                  >
                    Resumen de preguntas
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          ) : (
            <ScrollView contentContainerStyle={styles.questionContainer}>
              <Text style={styles.names}>
                {asker ? asker.name : "no hay nada en estado"}
              </Text>
              <Text style={styles.namesAndQuestions}>le pregunta</Text>
              <Text style={styles.namesAndQuestions}>a</Text>
              <Text style={styles.names}>
                {answerer ? answerer.name : "no hay nada en estado"}
              </Text>
              <Image
                style={{
                  ...styles.image,
                  width: 85,
                  height: 90,
                  marginVertical: 20,
                }}
                source={require("../assets/emoticonFace.png")}
                resizeMode="cover"
              />
              <View style={styles.questionSubContainer}>
                <Text style={styles.question}>{questionToAsk}</Text>
                {!happyWithAnswer ? (
                  <View style={{ marginTop: 10, alignSelf: "center" }}>
                    <TouchableOpacity onPress={setNextQuestionToShowButton}>
                      <View style={styles.btnContainer}>
                        <Text
                          style={{
                            color: Colors.darkBlue,
                            fontSize: 20,
                            fontWeight: "bold",
                            padding: 5,
                          }}
                        >
                          Satisfechos con la respuesta?
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity onPress={updatePlayersAskStatus}>
                    <View style={styles.nextBtnContainer}>
                      <Text
                        style={{
                          color: "black",
                          fontSize: 20,
                          fontFamily: "nexaRust-Sans",
                          padding: 5,
                          textAlign: "center",
                        }}
                      >
                        SIGUIENTE
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>
              <TouchableOpacity onPress={toggleModalToShowSummary}>
                <View style={styles.resumenPreguntasBtnContainer}>
                  <Text
                    style={{
                      color: "white",
                      fontSize: 14,
                      fontFamily: "nexaRust-Handmade",
                      padding: 5,
                      textAlign: "center",
                    }}
                  >
                    Resumen de preguntas
                  </Text>
                </View>
              </TouchableOpacity>
            </ScrollView>
          )}
        </View>
      )}
      <Modal
        animationType="slide"
        visible={modalToShowSummary}
        transparent={true}
      >
        <ScrollView contentContainerStyle={styles.modalContainer}>
          <View style={styles.closeBtnContainer}>
            <Text onPress={toggleModalToShowSummary} style={styles.closeBtn}>
              Cerrar
            </Text>
          </View>
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Resumen de Preguntas</Text>
            <View
              style={{
                borderBottomColor: "white",
                borderBottomWidth: 1,
                marginBottom: 5,
              }}
            />
            {summaryOfQuestionsList}
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
};

export default QuestionsScreen;
