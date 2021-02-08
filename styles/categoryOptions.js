import { StyleSheet } from "react-native";
import Colors from "../constants/colors";

const styles = StyleSheet.create({
  mainContainer: {
    // width: 390,
    marginTop: 10,
    marginBottom: 150,
    flex: 1,
  },
  buttonContainer: {
    // marginTop: 10,
    alignItems: "center",
    textAlign: "center",
    flexDirection: "row",
    justifyContent: "space-around",
    flex: 1,
    zIndex: 3,
  },
  singleBtnContainerAnimal: {
    backgroundColor: "rgba(49,157,135,0.59)",
    paddingVertical: 20,
    flex: 0.49,
    alignItems: "center",
    borderRadius: 5,
  },
  singleBtnContainerComida: {
    flex: 0.49,
    backgroundColor: "rgba(45, 147, 178, 0.6)",
    paddingVertical: 20,
    alignItems: "center",
    borderRadius: 5,
  },
  singleBtnContainerRopa: {
    backgroundColor: "rgba(136,45,176,0.6)",
    paddingVertical: 20,
    alignItems: "center",
    borderRadius: 5,
    flex: 0.49,
  },
  singleBtnContainerLugares: {
    backgroundColor: "rgba(179,178,15,0.6)",
    paddingVertical: 20,
    alignItems: "center",
    borderRadius: 5,
    flex: 0.49,
  },
  singleBtnContainerDeportes: {
    backgroundColor: "rgba(176,85,33,0.6)",
    paddingVertical: 20,
    alignItems: "center",
    borderRadius: 5,
    flex: 0.49,
  },
  singleBtnContainerFrutas: {
    backgroundColor: "rgba(176,33,90,0.6)",
    paddingVertical: 20,
    alignItems: "center",
    borderRadius: 5,
    flex: 0.49,
  },
  textUnderBtns: {
    fontSize: 22,
    color: "white",
    // fontWeight: "700",
    fontFamily: "nexaRust-Slab",
  },
  buttons: {
    paddingVertical: 50,
    width: 180,
    textAlign: "center",
    justifyContent: "center",
  },
  categoryContainer: {
    alignItems: "center",
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "white",
    width: 350,
    padding: 5,
    borderRadius: 5,
    alignSelf: "center",
  },
  modalContainer: {
    // backgroundColor: "rgba(4,13,32,0.93)",
    height: 600,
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
});

export default styles;
