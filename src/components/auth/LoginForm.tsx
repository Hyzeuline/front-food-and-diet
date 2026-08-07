import { Text, TextInput, TouchableOpacity, View } from "react-native";
import AppButton from "../shared/AppButton";
import BrandHeader from "../shared/BrandHeader";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { TLoginData, useLogin } from "../../hooks/auth/useLogin";
import { EMAIL_REGEX } from "../../utils/emailValidators";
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
      onSuccess: async ({ token }) => {
        await login(token);
        router.navigate("/home");
      },
    });
  };

  if (isPending) return <LoadingScreen />;

  return (
    <View className={ui.authForm.wrapper}>
      <BrandHeader />

      <View className={ui.authForm.fields}>
        <View className={ui.authForm.field}>
          <Text className={ui.authForm.label}>
            {t("authentification.emailLabel")}
          </Text>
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
                testID="email-input"
                className={ui.authForm.input}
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
            <Text className={ui.authForm.error}>{errors.email.message}</Text>
          )}
        </View>

        <View className={ui.authForm.field}>
          <Text className={ui.authForm.label}>
            {t("authentification.password")}
          </Text>
          <Controller
            control={control}
            rules={{
              required: t("authentification.fieldRequired"),
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <PasswordInput
                testID="password-input"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
            name="password"
          />
          {errors.password && (
            <Text className={ui.authForm.error}>{errors.password.message}</Text>
          )}
          <TouchableOpacity
            className={ui.authForm.forgot}
            onPress={() => router.navigate("/auth/forgot-password")}
          >
            <Text className={ui.authForm.forgotLabel}>
              {t("authentification.forgotPassword")}
            </Text>
          </TouchableOpacity>
        </View>

        {isError && <Text className={ui.authForm.error}>{error?.message}</Text>}

        <AppButton
          className={ui.authForm.submit}
          labelStyle={ui.authForm.submitLabel}
          label={t("authentification.login")}
          onPress={handleSubmit(onLogin)}
          disabled={isPending}
        />

        <View className={ui.authForm.redirect}>
          <Text className={ui.authForm.redirectText}>
            {t("authentification.noAccount")}
          </Text>
          <TouchableOpacity onPress={() => router.navigate("/auth/signup")}>
            <Text className={ui.authForm.redirectLink}>
              {t("authentification.comeHere")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
