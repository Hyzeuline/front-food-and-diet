import { MaterialCommunityIcons, FontAwesome6 } from "@expo/vector-icons";

const ICON_SIZE = 20;

export const ALLERGIES = [
  {
    labelKey: "menus.gluten",
    value: "gluten",
    icon: (color: string) => (
      <MaterialCommunityIcons name="barley" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.milk",
    value: "milk",
    icon: (color: string) => (
      <MaterialCommunityIcons name="cow" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.eggs",
    value: "egg",
    icon: (color: string) => (
      <MaterialCommunityIcons name="egg-outline" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.peanuts",
    value: "peanut",
    icon: (color: string) => (
      <MaterialCommunityIcons name="peanut-outline" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.tree_nuts",
    value: "nuts",
    icon: (color: string) => (
      <MaterialCommunityIcons name="tree-outline" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.fish",
    value: "fish",
    icon: (color: string) => (
      <MaterialCommunityIcons name="fish" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.molluscs",
    value: "mollusc",
    icon: (color: string) => (
      <MaterialCommunityIcons name="snail" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.soy",
    value: "soya",
    icon: (color: string) => (
      <MaterialCommunityIcons name="sprout-outline" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.sesame",
    value: "sesame",
    icon: (color: string) => (
      <MaterialCommunityIcons name="seed-outline" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.lupin",
    value: "lupine",
    icon: (color: string) => (
      <MaterialCommunityIcons name="flower-outline" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.crustaceans",
    value: "crustacean",
    icon: (color: string) => (
      <FontAwesome6 name="shrimp" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.mustard",
    value: "mustard",
    icon: (color: string) => (
      <MaterialCommunityIcons name="grain" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.celery",
    value: "celery",
    icon: (color: string) => (
      <MaterialCommunityIcons name="leek" size={ICON_SIZE} color={color} />
    ),
  },
  {
    labelKey: "menus.sulfites",
    value: "sulphites",
    icon: (color: string) => (
      <MaterialCommunityIcons name="flask-outline" size={ICON_SIZE} color={color} />
    ),
  },
];
