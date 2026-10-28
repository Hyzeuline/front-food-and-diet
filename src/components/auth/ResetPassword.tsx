import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { ui } from "../../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import { router, useLocalSearchParams } from "expo-router";
import { useSnackBarAuth } from "../../hooks/auth/useSnackBarAuth";
import { useResetPassword } from "../../hooks/auth/useResetPassword";
import FormField from "../shared/FormField";
import LoadingScreen from "../shared/LoadingScreen";

export const ResetPassword = () => {
  const { t } = useTranslation();
  const { token } = useLocalSearchParams<{ token: string }>();

  const { mutate, isPending } = useResetPassword();
  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: "",
      confirmpassword: "",
    },
  });
  const { showResetSuccess, showResetError } = useSnackBarAuth();

  const onReset = (data: { password: string; confirmpassword: string }) => {
    mutate(
      { newPassword: data.password, token },
      {
        onSuccess: () => {
          showResetSuccess();
          router.navigate("/auth/login");
        },
        onError: error => showResetError(error.message),
      },
    );
  };

  if (isPending) return <LoadingScreen />;

  return (
    <View className={ui.common.container}>
      <Text className={ui.common.h1} accessibilityRole="header">{t("authentification.resetPassword")}</Text>
      <View className={ui.authForm.fields}>
        <FormField
          control={control}
          name="password"
          label={t("authentification.newPassword")}
          rules={{
            required: t("authentification.fieldRequired"),
            minLength: {
              value: 12,
              message: t("authentification.lengthPassword"),
            },
          }}
          error={errors.password?.message}
          testID="password-input"
          secure
        />
        <FormField
          control={control}
          name="confirmpassword"
          label={t("authentification.confirmPassword")}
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
          error={errors.confirmpassword?.message}
          testID="confirmpassword-input"
          secure
        />
      </View>
      <AppButton
        className={ui.authForm.submit}
        labelStyle={ui.authForm.submitLabel}
        label={t("authentification.resetAction")}
        onPress={handleSubmit(onReset)}
        disabled={isPending}
      />
    </View>
  );
};
