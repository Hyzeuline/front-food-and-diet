import { Text, TextInput, TouchableOpacity, View } from "react-native";
import AppButton from "../shared/AppButton";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Controller, useForm } from "react-hook-form";
import { ui } from "../../../constants/theme/styles";
import { TSignUpFormData, useSignUp } from "../../hooks/auth/useSignUp";
import { EMAIL_REGEX } from "../../utils/validators";
import PasswordInput from "../shared/PasswordInput";
import LoadingScreen from "../shared/LoadingScreen";

export const SignUpForm = () => {
  const { t } = useTranslation();

  const { mutate, isPending, isError, error } = useSignUp();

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

  const onSignUp = (data: TSignUpFormData) => {
    mutate(
      { email: data.email, username: data.username, password: data.password },
      {
        onSuccess: () => router.navigate("/auth/login"),
      },
    );
  };

  if (isPending) return <LoadingScreen />;

  return (
    <View className={ui.common.container}>
      <Text className={ui.common.h1}>{t("authentification.welcome")}</Text>
      <View className={ui.common.containerForm}>
        <Text className={ui.common.h2}>{t("authentification.username")}</Text>
        <Controller
          control={control}
          rules={{
            required: t("authentification.fieldRequired"),
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              className={`${ui.user.inputAuth} ${ui.common.h3}`}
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
          <Text className={ui.common.errorMessage}>{errors.username.message}</Text>
        )}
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
            minLength: {
              value: 12,
              message: t("authentification.lengthPassword"),
            },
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
        <Text className={ui.common.h2}>{t("authentification.confirmPassword")}</Text>
        <Controller
          control={control}
          rules={{
            required: t("authentification.fieldRequired"),
            validate: value =>
              value === getValues("password") ||
              t("authentification.passwordMismatch"),
            minLength: {
              value: 12,
              message: t("authentification.lengthPassword"),
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <PasswordInput
              placeholder={t("authentification.confirmPassword")}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
          )}
          name="confirmpassword"
        />
        {errors.confirmpassword && (
          <Text className={ui.common.errorMessage}>
            {errors.confirmpassword.message}
          </Text>
        )}
        {isError && <Text className={ui.common.errorMessage}>{error?.message}</Text>}
      </View>
      <View className={ui.common.containerButton}>
        <AppButton
          distinctStyle="bg-buttonBgPurple"
          label={t("authentification.signup")}
          onPress={handleSubmit(onSignUp)}
          disabled={isPending}
        />
        <TouchableOpacity onPress={() => router.navigate("/auth/login")}>
          <Text className={ui.common.buttonLabel}>
            {t("authentification.redirectSignin")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
