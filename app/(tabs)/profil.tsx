import Screen from "../../src/components/shared/Screen";
import { Profil } from "../../src/components/profil/Profil";

const ProfilScreen = () => {
  return (
    <Screen edges={["top"]}>
      <Profil />
    </Screen>
  );
};

export default ProfilScreen;
