import { useState } from "react";
import type { LoginData } from "../components/LoginForm";

export const useLogin = () => {
  const [form, setForm] = useState<LoginData>({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Partial<LoginData>>({});

  const validate = (data: any) => {
    const newErrors: Partial<LoginData> = {};

    if (!data.email.includes("@")) {
      newErrors.email = "Invalid email";
    }

    if (data.password.length < 4) {
      newErrors.password = "Password must be at least 4 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  const handleLogin = (data: any) => {};

  return {
    handleLogin,
    isLoading,
    errors,
    form,
    setForm,
  };
};
