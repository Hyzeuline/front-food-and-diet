import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { BackButton } from "../shared/BackButton";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import FormField from "../shared/FormField";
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
        <Text className={ui.authForm.title} accessibilityRole="header">
          {t("authentification.resetPassword")}
        </Text>
      </View>

      <View className={ui.authForm.fields}>
        <FormField
          control={control}
          name="email"
          label={t("authentification.emailLabel")}
          rules={{
            required: t("authentification.fieldRequired"),
            pattern: {
              value: EMAIL_REGEX,
              message: t("authentification.invalidEmail"),
            },
          }}
          error={errors.email?.message}
          testID="email-input"
          keyboardType="email-address"
        />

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
