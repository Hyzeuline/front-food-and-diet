import { View } from "react-native";
import LottieView from "lottie-react-native";
import { loader, ui } from "../../../constants/theme/styles";
import broccolisLoader from "../../../assets/loader/brocolis-loader.json";

const LoadingScreen = () => (
  <View className={ui.common.container}>
    <LottieView source={broccolisLoader} autoPlay loop style={loader} />
  </View>
);

export default LoadingScreen;
