import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, View } from "react-native";
import { BackButton } from "../shared/BackButton";
import { ui } from "../../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import {
  TForgotData,
  useForgotPassword,
} from "../../hooks/auth/useForgotPassword";
import { router } from "expo-router";
import { useSnackBarAuth } from "../../hooks/auth/useSnackBarAuth";
import LoadingScreen from "../shared/LoadingScreen";
import { EMAIL_REGEX } from "../../utils/validators";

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

  if (isPending) return <LoadingScreen />;

  return (
    <View className="flex-1">
      <BackButton />
      <View className={ui.common.container}>
        <Text className={ui.common.h1}>{t("authentification.resetPassword")}</Text>
        <View className={ui.common.containerForm}>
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
        </View>
        {errors.email && (
          <Text className={ui.common.errorMessage}>{errors.email.message}</Text>
        )}
        <AppButton
          distinctStyle="bg-buttonBgGreen"
          label={t("authentification.forgotAction")}
          onPress={handleSubmit(onForgot)}
          disabled={isPending}
        />
      </View>
    </View>
  );
};
