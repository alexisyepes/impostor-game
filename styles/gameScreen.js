import { StyleSheet } from "react-native";
import Colors from "../constants/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDarkest,
    alignItems: "center",
    // justifyContent: "center",
    padding: 20,
    width: 400,
  },
  trueContainer: {
    backgroundColor: Colors.backgroundDarkest,
    alignItems: "center",
    padding: 10,
    width: 380,
    marginVertical: 5,
  },
  fontHeading: {
    color: Colors.fog,
    fontSize: 25,
    alignSelf: "center",
    width: 200,
    textAlign: "center",
    // fontWeight: "bold",
    fontFamily: "nexaRust-Slab",
  },
  fontHeadingSecond: {
    color: Colors.primary2,
    fontSize: 26,
    alignSelf: "center",
    width: 300,
    textAlign: "center",
    // fontWeight: "bold",
    marginVertical: 15,
    fontFamily: "nexaRust-Sans",
  },
  fontHeadingSecondName: {
    color: Colors.warning,
    fontSize: 35,
    textAlign: "center",
    // fontWeight: "bold",
    marginVertical: 15,
    fontFamily: "nexaRust-Slab",
  },
  modalContainer: {
    backgroundColor: "rgba(0,0,0,0.96)",
    justifyContent: "center",
    alignSelf: "center",
    height: 600,
    width: 400,
    // margin: "auto",
    borderRadius: 3,
  },
  categoryTitle: {
    fontWeight: "bold",
    color: "white",
    fontSize: 22,
    textAlign: "center",
  },
  btnContainer: {
    backgroundColor: Colors.darkBlue,
    padding: 10,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: Colors.fog,
  },
  btnContainerContinue: {
    backgroundColor: Colors.limeGreen,
    padding: 10,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: Colors.fog,
  },
  infoModalTextContainer: {
    borderRadius: 5,
    width: 250,
    padding: 5,
    alignSelf: "center",
    marginVertical: 10,
    alignItems: "center",
    borderWidth: 3,
    borderColor: Colors.fog,
  },
});

export default styles;
