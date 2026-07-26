import { colors } from "../../../constants/theme/colors";
import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, View } from "react-native";
import { ui } from "../../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import { Ionicons } from "@expo/vector-icons";

import { LanguageMenu } from "./LanguageMenu";
import { DeleteAccountModal } from "./DeleteAccountModal";

import { useProfilActions } from "../../hooks/profil/useProfilActions";
import { EMAIL_REGEX } from "../../utils/validators";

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
    <View className={ui.profil.profilWrapper}>
      <View className={ui.profil.profilContent}>
        <View className={ui.common.container}>
          <Ionicons name="person-circle-outline" size={70} color={colors.iconPrimary} />
          <Text className={ui.common.h1}>{t("profil.profilTitle")}</Text>
        </View>
        <View className={ui.common.containerForm}>
          <Text className={ui.common.h2}>{t("authentification.username")}</Text>
          <Controller
            control={control}
            rules={{
              required: t("authentification.fieldRequired"),
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`${ui.user.inputAuth} ${ui.common.h3}`}
                placeholder={t("authentification.username")}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                autoCapitalize="none"
              />
            )}
            name="username"
          />
          {errors.username && (
            <Text className={ui.common.errorMessage}>
              {errors.username.message}
            </Text>
          )}
          <Text className={`${ui.common.h2} ml-6`}>
            {t("authentification.email")}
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
          {errors.email && (
            <Text className={ui.common.errorMessage}>
              {errors.email.message}
            </Text>
          )}
          <LanguageMenu />
        </View>
        <View className={ui.common.containerButton}>
          <AppButton
            distinctStyle={ui.common.updateButton}
            label={t("profil.updateProfil")}
            onPress={handleSubmit(onUpdate)}
          />
          <AppButton
            distinctStyle={ui.profil.deleteButton}
            label={t("profil.deleteAccount")}
            onPress={openModal}
            labelStyle={ui.profil.deleteLabelButton}
          />
        </View>
      </View>
      <DeleteAccountModal
        isVisible={isModalVisible}
        onCancel={closeModal}
        onConfirm={onConfirmDelete}
      />
    </View>
  );
};
