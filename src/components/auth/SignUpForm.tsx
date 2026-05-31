import { Text, View, TextInput, TouchableOpacity } from "react-native";
import AppButton from "../shared/AppButton";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Controller, useForm } from "react-hook-form";
import { ui, loader } from "../../../constants/theme/styles";
import { useSignUp } from "../../hooks/auth/useSignUp";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";
import LottieView from "lottie-react-native";
import broccolisLoader from "../../../assets/loader/brocolis-loader.json";

type TSignUpData = {
  email: string;
  password: string;
  username: string;
  confirmpassword: string;
};

export const SignUpForm = () => {
  const { t } = useTranslation();

  const { mutate, isPending, isError, error } = useSignUp();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmpassword: "",
    },
  });

  const onSignUp = (data: TSignUpData) => {
    mutate(
      { email: data.email, username: data.username, password: data.password },
      {
        onSuccess: () => router.navigate("/auth/login"),
      },
    );
  };

  if (isPending) {
    return (
      <View className={ui.container}>
        <LottieView
          source={broccolisLoader}
          autoPlay
          loop
          style={loader}
        />
      </View>
    );
  }

  return (
    <View className={ui.container}>
      <Text className={ui.h1}>{t("authentification.welcome")}</Text>
      <View className={ui.containerForm}>
        <Text className={ui.h2}>{t("authentification.username")}</Text>
        <Controller
          control={control}
          rules={{
            required: t("authentification.fieldRequired"),
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              className={`${ui.inputAuth} ${ui.h3}`}
              placeholder={t("authentification.username")}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              autoCapitalize="none"
            />
          )}
          name="username"
        />
        {errors.username && (
          <Text className={ui.errorMessage}>{errors.username.message}</Text>
        )}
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
            minLength: {
              value: 12,
              message: t("authentification.lengthPassword"),
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <View className="self-stretch">
              <TextInput
                className={`${ui.inputAuth} ${ui.h3}`}
                placeholder={t("authentification.password")}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry={!showPassword}
                textContentType="oneTimeCode"
              />
              <TouchableOpacity
                className="absolute right-4 top-1/2 -translate-y-1/2"
                onPress={() => setShowPassword(prev => !prev)}
              >
                <Feather name={showPassword ? "eye-off" : "eye"} size={20} />
              </TouchableOpacity>
            </View>
          )}
          name="password"
        />
        {errors.password && (
          <Text className={ui.errorMessage}>{errors.password.message}</Text>
        )}
        <Text className={ui.h2}>{t("authentification.confirmPassword")}</Text>
        <Controller
          control={control}
          rules={{
            required: t("authentification.fieldRequired"),
            validate: value =>
              value === getValues("password") || t("authentification.passwordMismatch"),
            minLength: {
              value: 12,
              message: t("authentification.lengthPassword"),
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <View className="self-stretch">
              <TextInput
                className={`${ui.inputAuth} ${ui.h3}`}
                placeholder={t("authentification.confirmPassword")}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry={!showConfirmPassword}
                textContentType="oneTimeCode"
              />
              <TouchableOpacity
                className="absolute right-4 top-1/2 -translate-y-1/2"
                onPress={() => setShowConfirmPassword(prev => !prev)}
              >
                <Feather
                  name={showConfirmPassword ? "eye-off" : "eye"}
                  size={20}
                />
              </TouchableOpacity>
            </View>
          )}
          name="confirmpassword"
        />
        {errors.confirmpassword && (
          <Text className={ui.errorMessage}>
            {errors.confirmpassword.message}
          </Text>
        )}
        {isError && <Text className={ui.errorMessage}>{error?.message}</Text>}
      </View>
      <View className={ui.containerButton}>
        <AppButton
          bg="bg-buttonBgPurple"
          label={t("authentification.signup")}
          onPress={handleSubmit(onSignUp)}
          disabled={isPending}
        />
        <TouchableOpacity onPress={() => router.navigate("/auth/login")}>
          <Text className={ui.buttonLabel}>
            {t("authentification.redirectSignin")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
