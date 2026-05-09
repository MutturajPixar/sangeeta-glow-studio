import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMemo } from "react";

const ADMIN_PRINCIPALS: string[] = [
  // Add admin principal IDs here
];

export function useAuth() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();

  const principal = identity?.getPrincipal().toString();
  const isAuthenticated = !!identity;
  const isAdmin = useMemo(
    () => !!(principal && ADMIN_PRINCIPALS.includes(principal)),
    [principal],
  );
  const isLoading = loginStatus === "logging-in";

  return {
    identity,
    principal,
    isAuthenticated,
    isAdmin,
    isLoading,
    loginStatus,
    login,
    logout: clear,
  };
}
