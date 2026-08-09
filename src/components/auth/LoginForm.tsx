import { Text, TouchableOpacity, View } from "react-native";
import AppButton from "../shared/AppButton";
import BrandHeader from "../shared/BrandHeader";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { TLoginData, useLogin } from "../../hooks/auth/useLogin";
import { EMAIL_REGEX } from "../../utils/emailValidators";
import LoadingScreen from "../shared/LoadingScreen";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../contexts/AuthContext";
import { useContext } from "react";
import FormField from "../shared/FormField";
import AuthRedirect from "./AuthRedirect";
import ReconsentModal from "../legal/ReconsentModal";
import { CURRENT_CGU_VERSION } from "../../../constants/legal";
import { useReconsent } from "../../hooks/auth/useReconsent";

export const LoginForm = () => {
  const { t } = useTranslation();
  const { login } = useContext(AuthContext);
  const { mutate, isPending, isError, error } = useLogin();
  const reconsent = useReconsent();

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
      onSuccess: async ({ token, cguVersion }) => {
        await login(token);
        if (cguVersion !== CURRENT_CGU_VERSION) {
          reconsent.open();
        } else {
          router.navigate("/home");
        }
      },
    });
  };

  if (isPending) return <LoadingScreen />;

  return (
    <View className={ui.authForm.wrapper}>
      <BrandHeader />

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

        <View className={ui.authForm.field}>
          <FormField
            control={control}
            name="password"
            label={t("authentification.password")}
            rules={{
              required: t("authentification.fieldRequired"),
            }}
            error={errors.password?.message}
            testID="password-input"
            secure
          />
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

        <AuthRedirect
          text={t("authentification.noAccount")}
          linkLabel={t("authentification.comeHere")}
          to="/auth/signup"
        />
      </View>

      <ReconsentModal
        key={reconsent.isVisible ? "reconsent-open" : "reconsent-closed"}
        isVisible={reconsent.isVisible}
        isPending={reconsent.isPending}
        errorMessage={reconsent.errorMessage}
        onAccept={reconsent.onAccept}
        onRefuse={reconsent.onRefuse}
      />
    </View>
  );
};
