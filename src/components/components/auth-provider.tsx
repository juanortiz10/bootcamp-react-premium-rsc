"use client";
import { useEffect } from "react";

import { useAuthStore } from "../../store/auth";

const AuthProvider = () => {
  const { initialize } = useAuthStore();

  useEffect(() => {
    const cleanup = initialize();
    return cleanup;
  }, [initialize]);

  return null;
};

export default AuthProvider;
