import React, { useContext, useState } from "react";
import { GameContext } from "../context/PlayerContext";
import { StyleSheet, Text, View, Button } from "react-native";
import StartGameButton from "../components/StartGameButton";
import Colors from "../constants/colors";
import { Video } from "expo-av";
import FadeInView from "../components/FadeInView";

export default function HomeScreen(props) {
  const gameContext = useContext(GameContext);
  const [openLanguageOptions, setOpenLanguageOptions] = useState(false);

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, justifyContent: "center", borderRadius: 150 }}>
        <Video
          style={{
            zIndex: 1,
            width: 600,
            height: 300,
          }}
          shouldPlay
          source={require("../assets/handMoving.mp4")}
          isLooping
          resizeMode="cover"
          rate={1.0}
        />
      </View>
      <Text style={styles.fontHeading}>Impostor</Text>

      <View style={{ marginTop: 20, zIndex: 2 }}>
        <StartGameButton
          bgColor={Colors.primary2}
          onPressProp={() => {
            props.navigation.navigate({ routeName: "Setup" });
            setOpenLanguageOptions(false);
          }}
        >
          {gameContext.language === "english" ? "Play" : "Jugar"}
        </StartGameButton>
        <StartGameButton
          onPressProp={() => {
            props.navigation.navigate({ routeName: "HowToPlay" });
            setOpenLanguageOptions(false);
          }}
          bgColor={"orange"}
        >
          {gameContext.language === "english"
            ? "How to play"
            : "Como se juega?"}
        </StartGameButton>
        <StartGameButton
          bgColor={Colors.comidaBg}
          onPressProp={() => setOpenLanguageOptions(!openLanguageOptions)}
        >
          {gameContext.language === "english" ? "Language" : "Idioma"}
        </StartGameButton>
        {openLanguageOptions ? (
          <FadeInView duration={1000}>
            <View>
              <Button
                style={{ marginTop: 2 }}
                title="English"
                onPress={() => {
                  gameContext.setLanguage("english");
                  setOpenLanguageOptions(false);
                }}
                color={Colors.darkBlue}
              />
            </View>
            <View style={{ marginTop: 3 }}>
              <Button
                style={{ marginTop: 5 }}
                title="Spanish"
                onPress={() => {
                  gameContext.setLanguage("spanish");
                  setOpenLanguageOptions(false);
                }}
                color={Colors.darkBlue}
              />
            </View>
          </FadeInView>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    zIndex: 2,
  },
  fontHeading: {
    color: "white",
    fontSize: 34,
    textAlign: "center",
    marginTop: -30,
    // fontWeight: "bold",
    zIndex: 2,
    fontFamily: "Abstract-Groovy",
  },
  image: {
    marginBottom: 30,
  },
});
