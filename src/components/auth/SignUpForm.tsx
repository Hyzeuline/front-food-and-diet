import { Text, View } from "react-native";
import AppButton from "../shared/AppButton";
import BrandHeader from "../shared/BrandHeader";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Controller, useForm } from "react-hook-form";
import { ui } from "../../../constants/theme/styles";
import { TSignUpFormData, useSignUp } from "../../hooks/auth/useSignUp";
import { EMAIL_REGEX } from "../../utils/emailValidators";
import FormField from "../shared/FormField";
import Checkbox from "../shared/Checkbox";
import AuthRedirect from "./AuthRedirect";
import LoadingScreen from "../shared/LoadingScreen";
import LegalModal from "../legal/LegalModal";
import { CURRENT_CGU_VERSION } from "../../../constants/legal";
import { useVisibleModal } from "../../hooks/shared/useVisibleModal";
import { AuthContext } from "../../contexts/AuthContext";
import { useContext } from "react";

export const SignUpForm = () => {
  const { t } = useTranslation();
  const legalModal = useVisibleModal();
  const { login } = useContext(AuthContext);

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
      acceptTerms: false,
      consentHealthData: false,
    },
  });

  const onSignUp = (data: TSignUpFormData) => {
    mutate(
      {
        email: data.email,
        username: data.username,
        password: data.password,
        cguVersion: CURRENT_CGU_VERSION,
        consentHealthData: data.consentHealthData,
      },
      {
        onSuccess: async ({ token }) => {
          await login(token);
          router.navigate("/home");
        },
      },
    );
  };

  if (isPending) return <LoadingScreen />;

  return (
    <View className={ui.authForm.wrapper}>
      <BrandHeader />

      <View className={ui.authForm.fields}>
        <FormField
          control={control}
          name="username"
          label={t("authentification.username")}
          rules={{
            required: t("authentification.fieldRequired"),
          }}
          error={errors.username?.message}
          testID="username-input"
        />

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

        <FormField
          control={control}
          name="password"
          label={t("authentification.password")}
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

        <View className={ui.authForm.field}>
          <Controller
            control={control}
            rules={{
              required: t("authentification.acceptTermsRequired"),
            }}
            render={({ field: { onChange, value } }) => (
              <Checkbox
                testID="accept-terms"
                value={value}
                onValueChange={onChange}
              >
                {t("authentification.acceptTerms")}{" "}
                <Text className={ui.authForm.termsLink} onPress={legalModal.open}>
                  {t("authentification.termsLink")}
                </Text>
              </Checkbox>
            )}
            name="acceptTerms"
          />
          {errors.acceptTerms && (
            <Text className={ui.authForm.error}>
              {errors.acceptTerms.message}
            </Text>
          )}
        </View>

        <View className={ui.authForm.field}>
          <Controller
            control={control}
            rules={{
              required: t("authentification.acceptHealthDataRequired"),
            }}
            render={({ field: { onChange, value } }) => (
              <Checkbox
                testID="accept-health"
                value={value}
                onValueChange={onChange}
              >
                {t("authentification.acceptHealthData")}
              </Checkbox>
            )}
            name="consentHealthData"
          />
          {errors.consentHealthData && (
            <Text className={ui.authForm.error}>
              {errors.consentHealthData.message}
            </Text>
          )}
        </View>

        {isError && <Text className={ui.authForm.error}>{error?.message}</Text>}

        <AppButton
          className={ui.authForm.submitPurple}
          labelStyle={ui.authForm.submitLabel}
          label={t("authentification.signup")}
          onPress={handleSubmit(onSignUp)}
          disabled={isPending}
        />

        <AuthRedirect
          text={t("authentification.haveAccount")}
          linkLabel={t("authentification.comeHere")}
          to="/auth/login"
        />
      </View>

      <LegalModal
        isVisible={legalModal.isVisible}
        onClose={legalModal.close}
      />
    </View>
  );
};
