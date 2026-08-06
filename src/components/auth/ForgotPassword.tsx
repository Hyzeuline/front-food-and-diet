import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { BackButton } from "../shared/BackButton";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import {
  TForgotData,
  useForgotPassword,
} from "../../hooks/auth/useForgotPassword";
import { router } from "expo-router";
import { useSnackBarAuth } from "../../hooks/auth/useSnackBarAuth";
import LoadingScreen from "../shared/LoadingScreen";
import { EMAIL_REGEX } from "../../utils/emailValidators";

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
    <View className={ui.authForm.wrapperTop}>
      <BackButton />

      <View className={ui.authForm.header}>
        <View className={ui.welcome.iconBox}>
          <FontAwesome5 name="key" size={28} color={colors.textAccent} />
        </View>
        <Text className={ui.authForm.title}>
          {t("authentification.resetPassword")}
        </Text>
      </View>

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

        <AppButton
          className={ui.authForm.submit}
          labelStyle={ui.authForm.submitLabel}
          label={t("authentification.forgotAction")}
          onPress={handleSubmit(onForgot)}
          disabled={isPending}
        />
      </View>
    </View>
  );
};
