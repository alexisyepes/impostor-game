import React from "react";
import { TextInput, StyleSheet } from "react-native";
import Colors from "../constants/colors";

const Input = (props) => {
  return <TextInput clearButtonMode="always" {...props} style={{ ...styles.input, ...props.style }} />;
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderBottomColor: Colors.limeGreen,
    borderBottomWidth: 1,
    marginVertical: 10,
    color: "black",
    fontSize: 18,
    backgroundColor: "white",
    borderRadius: 5,
  },
});

export default Input;
