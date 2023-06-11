import { useContext } from "react";
import {
    TouchableOpacity,
    View,
    StyleSheet,
    Image
} from "react-native" 
import { GameContext } from "../context/PlayerContext";
import Colors from "../constants/colors";

export function LanguageSwitcher() {
    const gameContext = useContext(GameContext)

    return (
        <TouchableOpacity onPress={() => console.log("Clicked")}>
            <View style={styles.flagsContainer}>
                <TouchableOpacity
                    onPress={() => {
                        gameContext.setLanguage("spanish");
                        if (gameContext.hiddenTrue) {
                            gameContext.languageSwitchHandler("spanish", gameContext.category, gameContext.hiddenTrue);
                        }
                    }}
                    style={styles.buttonWrapper}
                >
                    <Image
                        style={styles.image}
                        source={require("../assets/spain.png")}
                        resizeMode="cover"
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        gameContext.setLanguage("english");
                        if (gameContext.hiddenTrue) {
                            gameContext.languageSwitchHandler("english", gameContext.category, gameContext.hiddenTrue);
                        }
                    }}
                    style={styles.buttonWrapper}
                >
                    <Image
                        style={styles.image}
                        source={require("../assets/uk.png")}
                        resizeMode="cover"
                    />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		marginTop: 0,
	},
	flagsContainer: {
		paddingTop: 5,
		// backgroundColor: Colors.backgroundDarkest,
		marginTop: 20,
		paddingBottom: 0,
		flexDirection: "row", // Display children in a row
		alignItems: "center", // Align items vertically at the center
		justifyContent: "center", // Align items horizontally at the center
	},
	image: {
		width: 26,
		height: 21,
		marginLeft: 20,
	},
});