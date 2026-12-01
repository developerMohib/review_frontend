"use server";

import { cookies } from "next/headers";
import { LoginInput, SignupInput } from "../validators/auth.validation";
import { redirect } from "next/navigation";
import type { UserData, UserRole } from "@/types";

const isUserRole = (role: unknown): role is UserRole =>
  role === "student" || role === "mentor" || role === "admin";

const isUserData = (value: unknown): value is UserData => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    isUserRole(user.role)
  );
};

export const registerUser = async (userData: SignupInput) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      },
    );
    const registerData = await res.json();
    return registerData;
  } catch (error) {
    return Error(error as any).message;
  }
};

export const loginUser = async (userData: LoginInput) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    const loginData = await res.json();
    if (loginData.success) {
      const token = loginData?.data?.token;
      if (typeof token !== "string" || !token) {
        throw new Error("Login response did not include an authentication token");
      }

      (await cookies()).set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
    }
    return loginData;
  } catch (error) {
    return Error(error as any).message;
  }
};

export const getCurrentUser = async (): Promise<UserData | null> => {
  const token = (await cookies()).get("token")?.value;
  if (!token) {
    return null;
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
    headers: {
      Cookie: `token=${token}`,
    },
    cache: "no-store",
  });

  if (response.status === 401 || response.status === 403) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch current user (${response.status})`);
  }

  const responseData: unknown = await response.json();
  if (
    typeof responseData !== "object" ||
    responseData === null ||
    !("success" in responseData) ||
    responseData.success !== true ||
    !("data" in responseData) ||
    !isUserData(responseData.data)
  ) {
    throw new Error("Invalid current-user response");
  }

  return responseData.data;
};

export async function logOut() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token) {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
        method: "POST",
        headers: { Cookie: `token=${token}` },
        cache: "no-store",
      });
    } catch (error) {
      console.error("Logout API error:", error);
    }
  }

  cookieStore.delete("token");
  redirect("/login");
}