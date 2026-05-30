import { useTranslation } from "react-i18next";
import Screen from "../../src/components/shared/Screen";
import { LoginForm } from "../../src/components/auth/LoginForm";

const Login = () => {
  const { t } = useTranslation();
  return (
    <Screen>
      <LoginForm />
    </Screen>
  );
};
export default Login;
