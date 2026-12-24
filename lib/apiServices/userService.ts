"use server";

import { cookies } from "next/headers";

import {
  adminUserResponseSchema,
  adminUsersResponseSchema,
  updateAdminUserSchema,
  type AdminUser,
  type UpdateAdminUserInput,
} from "@/lib/validators/user.validation";

const getApiUrl = () => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  return apiUrl.replace(/\/+$/, "");
};

const getAuthCookie = async () => {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    throw new Error("Authentication required. Please log in.");
  }

  return `token=${token}`;
};

const readResponse = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    throw new Error(`The users API returned an invalid response (${response.status}).`);
  }
};

const getErrorMessage = (data: unknown, status: number) => {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string"
  ) {
    return data.message;
  }

  return `Users API request failed (${status}).`;
};

export async function getAdminUsers(): Promise<AdminUser[]> {
  const response = await fetch(`${getApiUrl()}/users`, {
    headers: {
      Cookie: await getAuthCookie(),
    },
    cache: "no-store",
  });
  const data = await readResponse(response);

  if (!response.ok) {
    throw new Error(getErrorMessage(data, response.status));
  }

  const parsed = adminUsersResponseSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error("The users API returned invalid user data.");
  }

  return parsed.data.data;
}

export async function updateAdminUser(
  userId: string,
  input: UpdateAdminUserInput,
): Promise<AdminUser> {
  const parsedInput = updateAdminUserSchema.parse(input);
  const response = await fetch(
    `${getApiUrl()}/users/${encodeURIComponent(userId)}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: await getAuthCookie(),
      },
      body: JSON.stringify(parsedInput),
      cache: "no-store",
    },
  );
  const data = await readResponse(response);

  if (!response.ok) {
    throw new Error(getErrorMessage(data, response.status));
  }

  const parsed = adminUserResponseSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error("The users API returned invalid updated user data.");
  }

  return parsed.data.data;
}
