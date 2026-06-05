import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, View } from "react-native";
import { loader, ui } from "../../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import {
  TForgotData,
  useForgotPassword,
} from "../../hooks/auth/useForgotPassword";
import { router } from "expo-router";
import LottieView from "lottie-react-native";
import broccolisLoader from "../../../assets/loader/brocolis-loader.json";
import { useSnackBarAuth } from "../../hooks/auth/useSnackBarAuth";

export const ForgotPassword = () => {
  const { t } = useTranslation();
  const { mutate, isPending } = useForgotPassword();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
    },
  });
  const { showEmailSuccess, showEmailError } = useSnackBarAuth();

  const onForgot = (data: TForgotData) => {
    mutate(
      { email: data.email },
      {
        onSuccess: () => {
          showEmailSuccess();
          router.navigate("/auth/login");
        },
        onError: error => showEmailError(error.message),
      },
    );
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
      <Text className={ui.h1}>{t("authentification.resetPassword")}</Text>
      <View className={ui.containerForm}>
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
      </View>
      {errors.email && (
        <Text className={ui.errorMessage}>{errors.email.message}</Text>
      )}
      <AppButton
        distinctStyle="bg-buttonBgGreen"
        label={t("authentification.forgotAction")}
        onPress={handleSubmit(onForgot)}
        disabled={isPending}
      />
    </View>
  );
};
