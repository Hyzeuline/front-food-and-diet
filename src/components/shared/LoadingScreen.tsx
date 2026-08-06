import { ActivityIndicator, View } from "react-native";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";

const LoadingScreen = () => (
  <View className={ui.common.container}>
    <ActivityIndicator testID="loader" size="large" color={colors.textAccent} />
  </View>
);

export default LoadingScreen;
