import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { loader, ui } from "../../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import { router, useLocalSearchParams } from "expo-router";
import LottieView from "lottie-react-native";
import broccolisLoader from "../../../assets/loader/brocolis-loader.json";
import { useSnackBarAuth } from "../../hooks/auth/useSnackBarAuth";
import { useResetPassword } from "../../hooks/auth/useResetPassword";
import PasswordInput from "../shared/PasswordInput";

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
        <Text className={ui.h2}>{t("authentification.newPassword")}</Text>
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
          <Text className={ui.errorMessage}>{errors.password.message}</Text>
        )}
        <Text className={ui.h2}>{t("authentification.confirmPassword")}</Text>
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
          <Text className={ui.errorMessage}>
            {errors.confirmpassword.message}
          </Text>
        )}
      </View>
      <AppButton
        distinctStyle="bg-buttonBgGreen"
        label={t("authentification.resetAction")}
        onPress={handleSubmit(onReset)}
        disabled={isPending}
      />
    </View>
  );
};
