import { Text, TextInput, TouchableOpacity, View } from "react-native";
import AppButton from "../shared/AppButton";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { TLoginData, useLogin } from "../../hooks/auth/useLogin";
import { EMAIL_REGEX } from "../../utils/validators";
import LoadingScreen from "../shared/LoadingScreen";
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
        await login(token);
        router.navigate("/home");
      },
    });
  };

  if (isPending) return <LoadingScreen />;

  return (
    <View className={ui.common.container}>
      <View className={ui.common.containerForm}>
        <Text className={ui.common.h1}>{t("authentification.welcome")}</Text>
        <Text className={ui.common.h2}>{t("authentification.email")}</Text>
        <Controller
          control={control}
          rules={{
            required: t("authentification.fieldRequired"),
            pattern: {
              value: EMAIL_REGEX,
              message: t("authentification.invalidEmail"),
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              className={`${ui.user.inputAuth} ${ui.common.h3}`}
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
          <Text className={ui.common.errorMessage}>{errors.email.message}</Text>
        )}
        <Text className={ui.common.h2}>{t("authentification.password")}</Text>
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
          <Text className={ui.common.errorMessage}>{errors.password.message}</Text>
        )}
        {isError && <Text className={ui.common.errorMessage}>{error?.message}</Text>}
      </View>
      <View className={ui.common.containerButton}>
        <TouchableOpacity
          onPress={() => router.navigate("/auth/forgot-password")}
        >
          <Text className={ui.common.buttonLabel}>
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
          <Text className={ui.common.buttonLabel}>
            {t("authentification.redirectSignup")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
