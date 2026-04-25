"use client";

export const ADMIN_CREDENTIALS = {
  email: "admin@reppoure.gov.lr",
  password: "Admin@2026",
};

export function setAdminSession() {
  if (typeof window !== "undefined") {
    sessionStorage.setItem("admin_authenticated", "true");
  }
}

export function clearAdminSession() {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem("admin_authenticated");
  }
}

export function isAuthenticated(): boolean {
  if (typeof window !== "undefined") {
    return sessionStorage.getItem("admin_authenticated") === "true";
  }
  return false;
}
