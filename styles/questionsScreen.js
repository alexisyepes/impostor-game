import { StyleSheet } from "react-native";
import Colors from "../constants/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDarkest,
    // alignItems: "center",
    // padding: 20,
    borderRadius: 15,
    // justifyContent: "center",
  },
  btnContainer: {
    backgroundColor: Colors.lightBlue,
    borderRadius: 5,
    marginVertical: 10,
  },
  nextBtnContainer: {
    backgroundColor: Colors.limeGreen,
    borderRadius: 5,
    marginVertical: 15,
    // alignSelf: "center",
  },
  resumenPreguntasBtnContainer: {
    backgroundColor: Colors.accent,
    borderRadius: 5,
    marginTop: 15,
    width: 150,
    alignSelf: "center",
  },
  questionContainer: {
    backgroundColor: Colors.backgroundDarkest,
    alignItems: "center",
  },
  questionSubContainer: {
    backgroundColor: Colors.backgroundDarkest,
    borderColor: Colors.fog,
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    alignSelf: "center",
    justifyContent: "center",
    alignContent: "center",
  },
  fontHeading: {
    color: Colors.primary,
    fontSize: 25,
    textAlign: "center",
    fontWeight: "bold",
  },
  fontHeadingSecond: {
    color: Colors.accent,
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
    marginTop: 15,
  },
  title: {
    color: "yellow",
    fontSize: 34,
    width: 250,
    textAlign: "center",
    alignSelf: "center",
    marginTop: 5,
    fontFamily: "Abstract-Groovy",
  },
  question: {
    alignSelf: "center",
    textAlign: "center",
    color: Colors.warningLighter,
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 5,
  },
  names: {
    color: "yellow",
    fontSize: 30,
    marginTop: 5,
    fontFamily: "Abstract-Groovy",
  },
  namesAndQuestions: {
    fontFamily: "nexaRust-Handmade",
    color: "white",
    fontSize: 24,
    marginTop: 5,
  },
  modalContainer: {
    backgroundColor: "rgba(0,0,0,0.96)",
    height: 700,
    width: 390,
    margin: "auto",
    borderRadius: 3,
  },
  closeBtnContainer: {
    textAlign: "right",
  },
  closeBtn: {
    color: "black",
    fontSize: 14,
    backgroundColor: Colors.fog,
    width: 50,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 5,
    marginLeft: 300,
    borderRadius: 3,
    paddingHorizontal: 5,
  },
  summaryContainer: {
    padding: 20,
  },
  summaryTitle: {
    color: "white",
    fontSize: 24,
    textAlign: "center",
  },
});

export default styles;
