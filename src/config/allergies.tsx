import { MaterialCommunityIcons, FontAwesome6 } from "@expo/vector-icons";
import { colors } from "../../constants/theme/colors";

const ICON_SIZE = 20;
const ICON_COLOR = colors.iconSecondary;

export const ALLERGIES = [
  {
    labelKey: "menus.gluten",
    value: "gluten",
    icon: (
      <MaterialCommunityIcons name="barley" size={ICON_SIZE} color={ICON_COLOR} />
    ),
  },
  {
    labelKey: "menus.milk",
    value: "milk",
    icon: (
      <MaterialCommunityIcons name="cow" size={ICON_SIZE} color={ICON_COLOR} />
    ),
  },
  {
    labelKey: "menus.eggs",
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
    labelKey: "menus.peanuts",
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
    labelKey: "menus.tree_nuts",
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
    labelKey: "menus.fish",
    value: "fish",
    icon: (
      <MaterialCommunityIcons name="fish" size={ICON_SIZE} color={ICON_COLOR} />
    ),
  },
  {
    labelKey: "menus.molluscs",
    value: "mollusc",
    icon: (
      <MaterialCommunityIcons name="snail" size={ICON_SIZE} color={ICON_COLOR} />
    ),
  },
  {
    labelKey: "menus.soy",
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
    labelKey: "menus.sesame",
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
    labelKey: "menus.lupin",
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
    labelKey: "menus.crustaceans",
    value: "crustacean",
    icon: <FontAwesome6 name="shrimp" size={ICON_SIZE} color={ICON_COLOR} />,
  },
  {
    labelKey: "menus.mustard",
    value: "mustard",
    icon: (
      <MaterialCommunityIcons name="grain" size={ICON_SIZE} color={ICON_COLOR} />
    ),
  },
  {
    labelKey: "menus.celery",
    value: "celery",
    icon: (
      <MaterialCommunityIcons name="leek" size={ICON_SIZE} color={ICON_COLOR} />
    ),
  },
  {
    labelKey: "menus.sulfites",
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
