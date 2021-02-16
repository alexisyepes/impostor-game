import { createStackNavigator } from "react-navigation-stack";
import { createDrawerNavigator } from "react-navigation-drawer";
import { createAppContainer } from "react-navigation";
import HomeScreen from "../../Screens/HomeScreen";
import SetupGameScreen from "../../Screens/SetupGameScreen";
import GameScreen from "../../Screens/GameScreen";
import CategoryScreen from "../../Screens/CategoryScreen";
import VotingScreen from "../../Screens/VotingScreen";
import HowToPlayScreen from "../../Screens/HowToPlayScreen";
// import { NavigationContainer } from "@react-navigation/native";

const HomeNavigator = createStackNavigator(
  {
    Home: HomeScreen,
    Setup: SetupGameScreen,
    Game: GameScreen,
    Category: CategoryScreen,
    Voting: VotingScreen,
    HowToPlay: HowToPlayScreen,
  },
  {
    headerMode: "none",
  }
);

// const MainNavigator = createDrawerNavigator({
//   HomeNav: {
//     screen: HomeNavigator,
//     navigationOptions: {
//       drawerLabel: "Home",
//     },
//   },
// });

export default createAppContainer(HomeNavigator);
