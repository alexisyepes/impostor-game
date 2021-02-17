import React from "react";
import { View } from "react-native";

const HorizontalLine = (props) => (
  <View
    style={{
      borderBottomColor: props.color,
      borderBottomWidth: 1,
    }}
  />
);

export default HorizontalLine;
