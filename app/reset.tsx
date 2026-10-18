import { Redirect, useLocalSearchParams } from "expo-router";

export default function ResetRedirect() {
  const { token } = useLocalSearchParams<{ token: string }>();

  if (!token) return <Redirect href="/auth/login" />;

  return <Redirect href={{ pathname: "/auth/reset-password", params: { token } }} />;
}
