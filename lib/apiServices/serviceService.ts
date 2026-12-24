"use server";

import { cookies } from "next/headers";

import {
  mentorServiceFormSchema,
  mentorSlotFormSchema,
  myServicesResponseSchema,
  serviceQuerySchema,
  serviceResponseSchema,
  servicesResponseSchema,
  slotResponseSchema,
  slotsResponseSchema,
  updateMentorSlotSchema,
  type MentorServiceInput,
  type MentorSlotInput,
  type MentorSlotUpdate,
  type ServiceQuery,
} from "@/lib/validators/service.validation";

class ApiRequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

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
    throw new Error(`The services API returned an invalid response (${response.status}).`);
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

  return `Services API request failed (${status}).`;
};

const parseSuccess = <T>(
  data: unknown,
  schema: { safeParse: (input: unknown) => { success: boolean; data?: T } },
  errorMessage: string,
): T => {
  const parsed = schema.safeParse(data);
  if (!parsed.success || parsed.data === undefined) {
    throw new Error(errorMessage);
  }

  return parsed.data;
};

const requestJson = async (
  path: string,
  options: RequestInit = {},
  authenticated = false,
) => {
  const headers = new Headers(options.headers);
  if (authenticated) {
    headers.set("Cookie", await getAuthCookie());
  }

  const response = await fetch(`${getApiUrl()}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });
  const data = await readResponse(response);

  if (!response.ok) {
    throw new ApiRequestError(
      getErrorMessage(data, response.status),
      response.status,
    );
  }

  return data;
};

export async function getPublicServices(input: ServiceQuery) {
  const query = serviceQuerySchema.parse(input);
  const params = new URLSearchParams({
    page: String(query.page),
    limit: String(query.limit),
    sortBy: query.sortBy,
    sortOrder: query.sortOrder,
  });
  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category", query.category);

  const data = await requestJson(`/services/all?${params}`);
  return parseSuccess(
    data,
    servicesResponseSchema,
    "The services API returned invalid service data.",
  ).data;
}

export async function getPublicService(serviceId: string) {
  let data: unknown;
  try {
    data = await requestJson(`/services/${encodeURIComponent(serviceId)}`);
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) {
      return null;
    }
    throw error;
  }

  return parseSuccess(
    data,
    serviceResponseSchema,
    "The services API returned invalid service data.",
  ).data;
}

export async function getPublicServiceSlots(
  serviceId: string,
  input: { page?: number; limit?: number; availableOnly?: boolean } = {},
) {
  const query = {
    page: input.page ?? 1,
    limit: input.limit ?? 100,
    availableOnly: input.availableOnly ?? true,
  };
  const params = new URLSearchParams({
    page: String(query.page),
    limit: String(query.limit),
    availableOnly: String(query.availableOnly),
  });
  const data = await requestJson(
    `/services/${encodeURIComponent(serviceId)}/slots?${params}`,
  );

  return parseSuccess(
    data,
    slotsResponseSchema,
    "The slots API returned invalid slot data.",
  ).data;
}

export async function getMyServices() {
  const data = await requestJson("/services/mine", {}, true);
  return parseSuccess(
    data,
    myServicesResponseSchema,
    "The services API returned invalid mentor service data.",
  ).data;
}

export async function createMentorService(input: MentorServiceInput) {
  const parsedInput = mentorServiceFormSchema.parse(input);
  const data = await requestJson(
    "/services",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsedInput),
    },
    true,
  );

  return parseSuccess(
    data,
    serviceResponseSchema,
    "The services API returned invalid service data.",
  ).data;
}

export async function updateMentorService(
  serviceId: string,
  input: MentorServiceInput,
) {
  const parsedInput = mentorServiceFormSchema.parse(input);
  const data = await requestJson(
    `/services/${encodeURIComponent(serviceId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsedInput),
    },
    true,
  );

  return parseSuccess(
    data,
    serviceResponseSchema,
    "The services API returned invalid service data.",
  ).data;
}

export async function deleteMentorService(serviceId: string) {
  return requestJson(
    `/services/${encodeURIComponent(serviceId)}`,
    { method: "DELETE" },
    true,
  );
}

export async function createMentorSlot(
  serviceId: string,
  input: MentorSlotInput,
) {
  const parsedInput = mentorSlotFormSchema.parse(input);
  const data = await requestJson(
    `/services/${encodeURIComponent(serviceId)}/slots`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsedInput),
    },
    true,
  );

  return parseSuccess(
    data,
    slotResponseSchema,
    "The slots API returned invalid slot data.",
  ).data;
}

export async function updateMentorSlot(
  slotId: string,
  input: MentorSlotUpdate,
) {
  const parsedInput = updateMentorSlotSchema.parse(input);
  const data = await requestJson(
    `/slots/${encodeURIComponent(slotId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsedInput),
    },
    true,
  );

  return parseSuccess(
    data,
    slotResponseSchema,
    "The slots API returned invalid slot data.",
  ).data;
}

export async function deleteMentorSlot(slotId: string) {
  return requestJson(
    `/slots/${encodeURIComponent(slotId)}`,
    { method: "DELETE" },
    true,
  );
}
