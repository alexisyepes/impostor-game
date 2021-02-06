import React from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import Colors from "../constants/colors";

const MainButton = (props) => {
  return (
    <TouchableOpacity onPress={props.onPressProp}>
      <View style={styles.button} onPress={props.onPressProp}>
        <Text style={styles.textOnButton}>{props.children}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary2,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 7,
    padding: 10,
    alignItems: "center",
    marginVertical: 5,
    shadowColor: "yellow",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,
    elevation: 16,
  },
  textOnButton: {
    color: "white",
    fontSize: 18,
    // fontWeight: "700",
    fontFamily: "nexaRust-Slab",
  },
});

export default MainButton;
