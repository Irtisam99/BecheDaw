import type { Account } from "@/lib/types";

// Banning works the same for buyers and sellers, so it lives in one place.
export const getBanQuestion = (user: Account) => ({
  title: `Ban ${user.name}?`,
  text: "They will be logged out everywhere and cannot log in again until you remove the ban.",
  button: "Ban account",
  path: `/users/${user._id}/ban`,
  method: "PATCH" as const,
  body: { isBanned: true },
  success: `${user.name} is banned`,
});

export const getUnbanAction = (user: Account) => ({
  path: `/users/${user._id}/ban`,
  method: "PATCH" as const,
  body: { isBanned: false },
  success: `${user.name} can log in again`,
});
