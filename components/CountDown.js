import React, { useState, useEffect } from "react";
import { View, Text, Image } from "react-native";

const CountDown = () => {
  const [seconds, setSeconds] = useState(30);
  const [showImage, setShowImage] = useState(false);

  useEffect(() => {
    let myInterval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }
      if (seconds === 0) {
        clearInterval(myInterval);
        setShowImage(true);
      }
    }, 1000);
    return () => {
      clearInterval(myInterval);
    };
  }, [seconds]);

  return (
    <View style={{ alignSelf: "center", marginVertical: 20 }}>
      {!showImage ? (
        <Text
          style={{
            color: "white",
            fontSize: 120,
            fontFamily: "Abstract-Groovy",
          }}
        >
          {seconds}
        </Text>
      ) : (
        <Image
          style={{
            // marginVertical: 20,
            width: 185,
            height: 155,
            alignSelf: "center",
          }}
          source={require("../assets/emoticonShh.png")}
          resizeMode="cover"
        />
      )}
    </View>
  );
};

export default CountDown;
