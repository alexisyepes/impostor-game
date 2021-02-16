import { StyleSheet } from "react-native";
import Colors from "../constants/colors";

const styles = StyleSheet.create({
  title: {
    color: "yellow",
    textAlign: "center",
    fontSize: 27,
    fontFamily: "Abstract-Groovy",
  },
  confirmContainer: {
    marginTop: 20,
    backgroundColor: Colors.fog,
    padding: 5,
    borderRadius: 5,
    borderColor: "white",
    borderWidth: 3,
    // alignItems: "center",
  },
  answers: {
    color: "black",
    textAlign: "center",
    fontSize: 27,
    backgroundColor: "white",
    marginTop: 15,
    borderRadius: 5,
    fontFamily: "Abstract-Groovy",
    // width: 300,
  },
  chosenAnswer: {
    color: "black",
    textAlign: "center",
    fontSize: 27,
    backgroundColor: "yellow",
    marginTop: 15,
    borderRadius: 5,
    fontFamily: "Abstract-Groovy",
    borderColor: "black",
    borderWidth: 2,
    padding: 5,
    marginVertical: 20,
  },
  confirmBtn: {
    color: "black",
    textAlign: "center",
    fontSize: 30,
    backgroundColor: Colors.limeGreen,
    marginTop: 5,
    borderRadius: 5,
    fontFamily: "Abstract-Groovy",
    borderColor: "black",
    borderWidth: 1,
    // paddingHorizontal: 2,
  },
  trueRevealedContainer: {
    // marginTop: 20,
    paddingVertical: 20,
  },
  image: {
    alignSelf: "center",
    marginVertical: 20,
  },
  timer: {
    fontSize: 140,
    color: "black",
    width: 150,
    borderRadius: 5,
    alignSelf: "center",
    textAlign: "center",
    fontFamily: "Abstract-Groovy",
    backgroundColor: "white",
    marginTop: 20,
  },
});

export default styles;
