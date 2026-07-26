import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { DropdownMenu } from "../../shared/DropdownMenu";
import { DietAllergiesContext, Diet } from "../../../contexts/DietAllergiesContext";
import { DIETS } from "../../../config/diets";

export const DietMenu = () => {
  const { t } = useTranslation();
  const { diet, setDiet } = useContext(DietAllergiesContext);

  const items = DIETS.map(dietOption => ({
    label: t(dietOption.labelKey),
    value: dietOption.value,
  }));

  return (
    <DropdownMenu
      label={t("menus.dietLabel")}
      items={items}
      value={diet}
      onChange={(value) => setDiet(value as Diet)}
    />
  );
};
