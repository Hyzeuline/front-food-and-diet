import { Text, TextInput, TouchableOpacity, View } from "react-native";
import AppButton from "../shared/AppButton";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ui, loader } from "../../../constants/theme/styles";
import LottieView from "lottie-react-native";
import broccolisLoader from "../../../assets/loader/brocolis-loader.json";
import { TLoginData, useLogin } from "../../hooks/auth/useLogin";
import { Controller, useForm } from "react-hook-form";
import { AuthContext } from "../../contexts/AuthContext";
import { useContext } from "react";
import PasswordInput from "../shared/PasswordInput";

export const LoginForm = () => {
  const { t } = useTranslation();
  const { login } = useContext(AuthContext);
  const { mutate, isPending, isError, error } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onLogin = (data: TLoginData) => {
    mutate(data, {
      onSuccess: async ({ token, username }) => {
        await login(token, username);
        router.navigate("/home");
      },
    });
  };

  if (isPending) {
    return (
      <View className={ui.container}>
        <LottieView source={broccolisLoader} autoPlay loop style={loader} />
      </View>
    );
  }

  return (
    <View className={ui.container}>
      <View className={ui.containerForm}>
        <Text className={ui.h1}>{t("authentification.welcome")}</Text>
        <Text className={ui.h2}>{t("authentification.email")}</Text>
        <Controller
          control={control}
          rules={{
            required: t("authentification.fieldRequired"),
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: t("authentification.invalidEmail"),
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              className={`${ui.inputAuth} ${ui.h3}`}
              placeholder={t("authentification.email")}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          )}
          name="email"
        />
        {errors.email && (
          <Text className={ui.errorMessage}>{errors.email.message}</Text>
        )}
        <Text className={ui.h2}>{t("authentification.password")}</Text>
        <Controller
          control={control}
          rules={{
            required: t("authentification.fieldRequired"),
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <PasswordInput
              placeholder={t("authentification.password")}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
          )}
          name="password"
        />

        {errors.password && (
          <Text className={ui.errorMessage}>{errors.password.message}</Text>
        )}
        {isError && <Text className={ui.errorMessage}>{error?.message}</Text>}
      </View>
      <View className={ui.containerButton}>
        <TouchableOpacity
          onPress={() => router.navigate("/auth/forgot-password")}
        >
          <Text className={ui.buttonLabel}>
            {t("authentification.forgotPassword")}
          </Text>
        </TouchableOpacity>
        <AppButton
          distinctStyle="bg-buttonBgGreen"
          label={t("authentification.login")}
          onPress={handleSubmit(onLogin)}
          disabled={isPending}
        />
        <TouchableOpacity onPress={() => router.navigate("/auth/signup")}>
          <Text className={ui.buttonLabel}>
            {t("authentification.redirectSignup")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
