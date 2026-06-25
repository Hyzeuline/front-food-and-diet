import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { MultiSelectMenu } from "../../shared/MultiSelectMenu";
import { MaterialCommunityIcons, FontAwesome6 } from "@expo/vector-icons";
import { DietAllergiesContext } from "../../../contexts/DietAllergiesContext";
import { colors } from "../../../../constants/theme/colors";

const ICON_SIZE = 20;
const ICON_COLOR = colors.iconSecondary;

export const AllergiesMenu = () => {
  const { t } = useTranslation();
  const { allergies, setAllergies } = useContext(DietAllergiesContext);

  const ALLERGIES = [
    {
      label: t("menus.gluten"),
      value: "gluten",
      icon: (
        <MaterialCommunityIcons
          name="barley"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.milk"),
      value: "milk",
      icon: (
        <MaterialCommunityIcons
          name="cow"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.eggs"),
      value: "egg",
      icon: (
        <MaterialCommunityIcons
          name="egg-outline"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.peanuts"),
      value: "peanut",
      icon: (
        <MaterialCommunityIcons
          name="peanut-outline"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.tree_nuts"),
      value: "nuts",
      icon: (
        <MaterialCommunityIcons
          name="tree-outline"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.fish"),
      value: "fish",
      icon: (
        <MaterialCommunityIcons
          name="fish"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.molluscs"),
      value: "mollusc",
      icon: (
        <MaterialCommunityIcons
          name="snail"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.soy"),
      value: "soya",
      icon: (
        <MaterialCommunityIcons
          name="sprout-outline"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.sesame"),
      value: "sesame",
      icon: (
        <MaterialCommunityIcons
          name="seed-outline"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.lupin"),
      value: "lupine",
      icon: (
        <MaterialCommunityIcons
          name="flower-outline"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.crustaceans"),
      value: "crustacean",
      icon: <FontAwesome6 name="shrimp" size={ICON_SIZE} color={ICON_COLOR} />,
    },
    {
      label: t("menus.mustard"),
      value: "mustard",
      icon: (
        <MaterialCommunityIcons
          name="grain"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.celery"),
      value: "celery",
      icon: (
        <MaterialCommunityIcons
          name="leek"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.sulfites"),
      value: "sulphites",
      icon: (
        <MaterialCommunityIcons
          name="flask-outline"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
  ];

  return (
    <MultiSelectMenu
      label={t("menus.allergiesLabel")}
      emptyLabel={t("menus.none")}
      items={ALLERGIES}
      values={allergies}
      onChange={setAllergies}
      onClear={() => setAllergies([])}
    />
  );
};
