import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, View } from "react-native";
import { ui } from "../../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import { BackButton } from "../shared/BackButton";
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
    <View className={ui.profilWrapper}>
      <BackButton />
      <View className={ui.profilContent}>
        <View className={ui.container}>
          <Ionicons name="person-circle-outline" size={70} color="black" />
          <Text className={ui.h1}>{t("profil.profilTitle")}</Text>
        </View>
        <View className={ui.containerForm}>
          <Text className={ui.h2}>{t("authentification.username")}</Text>
          <Controller
            control={control}
            rules={{
              required: t("authentification.fieldRequired"),
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`${ui.inputAuth} ${ui.h3}`}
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
            <Text className={ui.errorMessage}>{errors.username.message}</Text>
          )}
          <Text className={`${ui.h2} ml-6`}>{t("authentification.email")}</Text>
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
                className={`${ui.inputAuth} ${ui.h3}`}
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
            <Text className={ui.errorMessage}>{errors.email.message}</Text>
          )}
          <LanguageMenu />
        </View>
        <View className={ui.containerButton}>
          <AppButton
            distinctStyle={ui.updateButton}
            label={t("profil.updateProfil")}
            onPress={handleSubmit(onUpdate)}
          />
          <AppButton
            distinctStyle={ui.deleteButton}
            label={t("profil.deleteAccount")}
            onPress={openModal}
            labelStyle={ui.deleteLabelButton}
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
