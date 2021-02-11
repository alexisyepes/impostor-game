import { createDrawerNavigator } from "react-navigation-drawer";
import { createAppContainer } from "react-navigation";
import HomeScreen from "../../Screens/HomeScreen";
import SetupGameScreen from "../../Screens/SetupGameScreen";
import GameScreen from "../../Screens/GameScreen";
import CategoryScreen from "../../Screens/CategoryScreen";
import VotingScreen from "../../Screens/VotingScreen";
import Menu from "./HomeNavigator";
import Colors from "../../constants/colors";

const MainNavigator = createDrawerNavigator(
  {
    Menu,
    INICIO: {
      screen: HomeScreen,
    },
    JUGAR: {
      screen: SetupGameScreen,
    },
  },
  {
    drawerPosition: "right",
    drawerWidth: 200,
    drawerBackgroundColor: Colors.background,

    contentOptions: {
      labelStyle: {
        color: "white",
        fontFamily: "nexaRust-Slab",
        fontWeight: "normal",
      },
      activeBackgroundColor: "black",
    },
  }
);

export default createAppContainer(MainNavigator);
