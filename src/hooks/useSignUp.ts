import { useMutation } from "@tanstack/react-query";
import { api } from "../../lib/axios";

interface SignUpData {
  email: string;
  password: string;
}

interface SignUpResponse {
  message: string;
}

export const useSignUp = () => {
  return useMutation<SignUpResponse, Error, SignUpData>({
    mutationFn: (data: SignUpData) =>
      api.post("/auth/signup", data).then(res => res.data),
  });
};
