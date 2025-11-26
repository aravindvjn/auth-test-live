import { useState } from "react";
import type { RegisterData } from "../components/RegisterForm";

export const useRegister = () => {
  const [form, setForm] = useState<RegisterData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Partial<RegisterData>>({});

  const validate = () => {
    const newErrors: Partial<RegisterData> = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.includes("@")) {
      newErrors.email = "Invalid email";
    }

    if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  const handleRegister = (data: any) => {};

  return {
    handleRegister,
    isLoading,
    errors,
    form,
    setForm,
  };
};
