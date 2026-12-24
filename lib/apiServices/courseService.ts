import "server-only";

import {
  courseResponseSchema,
  coursesResponseSchema,
  type Course,
} from "@/lib/validators/course.validation";

const getApiUrl = () => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  return apiUrl.replace(/\/+$/, "");
};

const readApiError = async (response: Response) => {
  let message = `Course API request failed (${response.status}).`;

  try {
    const body: unknown = await response.json();
    if (
      typeof body === "object" &&
      body !== null &&
      "message" in body &&
      typeof body.message === "string"
    ) {
      message = body.message;
    }
  } catch {
    throw new Error(`Course API returned invalid JSON (${response.status}).`);
  }

  return message;
};

export async function getPublicCourses(): Promise<Course[]> {
  const response = await fetch(`${getApiUrl()}/courses/all?limit=100`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(await readApiError(response));
  }

  const result: unknown = await response.json();
  const parsed = coursesResponseSchema.safeParse(result);
  if (!parsed.success) {
    throw new Error("Course API returned invalid course-list data.");
  }

  return parsed.data.data.courses;
}

export async function getPublicCourse(courseId: string): Promise<Course | null> {
  const response = await fetch(
    `${getApiUrl()}/courses/${encodeURIComponent(courseId)}`,
    { cache: "no-store" },
  );
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(await readApiError(response));
  }

  const result: unknown = await response.json();
  const parsed = courseResponseSchema.safeParse(result);
  if (!parsed.success) {
    throw new Error("Course API returned invalid course data.");
  }

  return parsed.data.data;
}
