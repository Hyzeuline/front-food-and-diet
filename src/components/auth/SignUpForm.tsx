import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import AppButton from "../shared/AppButton";
import BrandHeader from "../shared/BrandHeader";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Controller, useForm } from "react-hook-form";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import { TSignUpFormData, useSignUp } from "../../hooks/auth/useSignUp";
import { EMAIL_REGEX } from "../../utils/emailValidators";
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
      acceptTerms: false,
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
    <View className={ui.authForm.wrapper}>
      <BrandHeader />

      <View className={ui.authForm.fields}>
        <View className={ui.authForm.field}>
          <Text className={ui.authForm.label}>
            {t("authentification.username")}
          </Text>
          <Controller
            control={control}
            rules={{
              required: t("authentification.fieldRequired"),
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                testID="username-input"
                className={ui.authForm.input}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                autoCapitalize="none"
              />
            )}
            name="username"
          />
          {errors.username && (
            <Text className={ui.authForm.error}>{errors.username.message}</Text>
          )}
        </View>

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
              minLength: {
                value: 12,
                message: t("authentification.lengthPassword"),
              },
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
        </View>

        <View className={ui.authForm.field}>
          <Text className={ui.authForm.label}>
            {t("authentification.confirmPassword")}
          </Text>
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
                testID="confirmpassword-input"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
            name="confirmpassword"
          />
          {errors.confirmpassword && (
            <Text className={ui.authForm.error}>
              {errors.confirmpassword.message}
            </Text>
          )}
        </View>

        <View className={ui.authForm.field}>
          <Controller
            control={control}
            rules={{
              required: t("authentification.acceptTermsRequired"),
            }}
            render={({ field: { onChange, value } }) => (
              <TouchableOpacity
                testID="accept-terms"
                className={ui.authForm.checkboxRow}
                activeOpacity={1}
                onPress={() => onChange(!value)}
              >
                <View
                  className={`${ui.authForm.checkbox} ${value ? ui.authForm.checkboxChecked : ""}`}
                >
                  {value && (
                    <Feather
                      name="check"
                      size={16}
                      color={colors.iconOnAccent}
                    />
                  )}
                </View>
                <Text className={ui.authForm.checkboxLabel}>
                  {t("authentification.acceptTerms")}{" "}
                  <Text className={ui.authForm.redirectLink}>
                    {t("authentification.termsLink")}
                  </Text>
                </Text>
              </TouchableOpacity>
            )}
            name="acceptTerms"
          />
          {errors.acceptTerms && (
            <Text className={ui.authForm.error}>
              {errors.acceptTerms.message}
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

        <View className={ui.authForm.redirect}>
          <Text className={ui.authForm.redirectText}>
            {t("authentification.haveAccount")}
          </Text>
          <TouchableOpacity onPress={() => router.navigate("/auth/login")}>
            <Text className={ui.authForm.redirectLink}>
              {t("authentification.comeHere")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
