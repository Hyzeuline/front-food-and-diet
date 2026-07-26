import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { MultiSelectMenu } from "../../shared/MultiSelectMenu";
import { DietAllergiesContext } from "../../../contexts/DietAllergiesContext";
import { ALLERGIES } from "../../../config/allergies";

export const AllergiesMenu = () => {
  const { t } = useTranslation();
  const { allergies, setAllergies } = useContext(DietAllergiesContext);

  const items = ALLERGIES.map(allergy => ({
    label: t(allergy.labelKey),
    value: allergy.value,
    icon: allergy.icon,
  }));

  return (
    <MultiSelectMenu
      label={t("menus.allergiesLabel")}
      emptyLabel={t("menus.none")}
      items={items}
      values={allergies}
      onChange={setAllergies}
      onClear={() => setAllergies([])}
    />
  );
};
