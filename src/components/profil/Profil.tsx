import { colors } from "../../../constants/theme/colors";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { ui } from "../../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import FormField from "../shared/FormField";
import { Foundation, Ionicons } from "@expo/vector-icons";

import { LanguageMenu } from "./LanguageMenu";
import { DeleteAccountLink } from "./DeleteAccountLink";
import { LegalLink } from "./LegalLink";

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
        <Text className={ui.authForm.title} accessibilityRole="header">{t("profil.profilTitle")}</Text>
      </View>

      <View className={ui.authForm.fields}>
        <FormField
          control={control}
          name="username"
          label={t("authentification.username")}
          rules={{ required: t("authentification.fieldRequired") }}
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

        <LegalLink />

        <DeleteAccountLink
          isModalVisible={isModalVisible}
          onOpen={openModal}
          onCancel={closeModal}
          onConfirm={onConfirmDelete}
        />
      </View>
    </View>
  );
};
