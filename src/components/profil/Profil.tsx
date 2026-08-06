import { colors } from "../../../constants/theme/colors";
import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { ui } from "../../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import { Foundation, Ionicons } from "@expo/vector-icons";

import { LanguageMenu } from "./LanguageMenu";
import { DeleteAccountModal } from "./DeleteAccountModal";

import { useProfilActions } from "../../hooks/profil/useProfilActions";
import { EMAIL_REGEX } from "../../utils/emailValidators";

export const Profil = () => {
  const { t } = useTranslation();
  const {
    user,
    isModalVisible,
    openModal,
    closeModal,
    onUpdate,
    onConfirmDelete,
  } = useProfilActions();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: user?.username ?? "",
      email: user?.email ?? "",
    },
  });

  return (
    <View className={ui.authForm.wrapper}>
      <View className={ui.authForm.header}>
        <View className={ui.profil.avatarBox}>
          <Ionicons name="person-outline" size={36} color={colors.textAccent} />
        </View>
        <Text className={ui.authForm.title}>{t("profil.profilTitle")}</Text>
      </View>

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

        <LanguageMenu />

        <AppButton
          className={`${ui.authForm.submit} flex-row-reverse gap-3`}
          labelStyle={ui.authForm.submitLabel}
          icon={
            <Foundation name="pencil" size={24} color={colors.textAnalyse} />
          }
          label={t("profil.updateProfil")}
          onPress={handleSubmit(onUpdate)}
        />

        <TouchableOpacity className={ui.profil.deleteLink} onPress={openModal}>
          <Ionicons name="trash-outline" size={20} color={colors.textError} />
          <Text className={ui.profil.deleteLinkLabel}>
            {t("profil.deleteAccount")}
          </Text>
        </TouchableOpacity>
      </View>

      <DeleteAccountModal
        isVisible={isModalVisible}
        onCancel={closeModal}
        onConfirm={onConfirmDelete}
      />
    </View>
  );
};
