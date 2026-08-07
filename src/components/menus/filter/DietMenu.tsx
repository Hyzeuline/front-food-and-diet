import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { ui } from "../../../../constants/theme/styles";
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
      labelClassName={ui.filter.fieldLabel}
      items={items}
      value={diet}
      onChange={(value) => setDiet(value as Diet)}
    />
  );
};
