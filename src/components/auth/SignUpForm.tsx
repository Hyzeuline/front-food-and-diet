import { Text, View, TextInput, TouchableOpacity } from "react-native";
import AppButton from "../AppButton";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { ui, shadows } from "../../../constants/theme/styles";
import { useSignUp } from "../../hooks/useSignUp";

export const SignUpForm = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const { mutate, isPending, isError, isSuccess, error } = useSignUp();

  const handleSignUp = () => {
    mutate(
      { email, password },
      {
        onSuccess: () => router.navigate("/auth/login"),
      },
    );
  };
  useEffect(() => {
    if (isSuccess) {
      router.navigate("/auth/login");
    }
  }, [isSuccess]);
  return (
    <View className={ui.container}>
      <Text className={ui.h1}>{t("appName")}</Text>
      <Text>{t("username")}</Text>
      <TextInput
        className={ui.inputAuth}
        placeholder={t("username")}
        value={username}
        onChangeText={setUsername}
        keyboardType="email-address"
        autoCapitalize="none"
      />{" "}
      <Text>{t("email")}</Text>
      <TextInput
        className={ui.inputAuth}
        placeholder={t("email")}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Text>{t("password")}</Text>
      <TextInput
        className={ui.inputAuth}
        placeholder={t("password")}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Text>{t("confirmPassword")}</Text>
      <TextInput
        className={ui.inputAuth}
        placeholder={t("confirmPassword")}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {isError && <Text className="text-textError">{error?.message}</Text>}
      {isPending && (
        <Text className="font-quicksand text-textMain">Chargement</Text> //ajout de la clé de traduction
      )}
      <AppButton
        bg="bg-buttonBgPurple"
        label={t("signup")}
        onPress={handleSignUp}
        disabled={isPending}
      />
      <TouchableOpacity onPress={() => router.navigate("/auth/login")}>
        <Text className={ui.buttonLabel}>{t("redirectSignin")}</Text>
      </TouchableOpacity>
    </View>
  );
};
