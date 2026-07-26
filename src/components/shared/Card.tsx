import { ReactNode } from "react";
import { Text, View } from "react-native";
import { ui } from "../../../constants/theme/styles";

interface CardProps {
  icon: ReactNode;
  iconCircleBg: string;
  title: string;
  headerRight?: ReactNode;
  children: ReactNode;
}

const Card = ({ icon, iconCircleBg, title, headerRight, children }: CardProps) => {
  return (
    <View className={ui.common.card}>
      <View className={ui.common.cardHeader}>
        <View className={`${ui.common.cardIconCircle} ${iconCircleBg}`}>{icon}</View>
        <Text className={ui.common.h3}>{title}</Text>
        {headerRight}
      </View>
      {children}
    </View>
  );
};

export default Card;
