"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import type { Course } from "@/lib/validators/course.validation";
import {
  addCourseToCart,
  getCourseCartSnapshot,
  getServerCourseCartSnapshot,
  removeCourseFromCart,
  subscribeToCourseCart,
} from "@/components/courses/courseCartStore";

interface CourseCartContextValue {
  items: Course[];
  isReady: boolean;
  addCourse: (course: Course) => boolean;
  removeCourse: (courseId: string) => void;
}

const CourseCartContext = createContext<CourseCartContextValue | null>(null);

export function CourseCartProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeToCourseCart,
    getCourseCartSnapshot,
    getServerCourseCartSnapshot,
  );

  useEffect(() => {
    if (snapshot.error) {
      toast.error(snapshot.error);
    }
  }, [snapshot.error]);

  return (
    <CourseCartContext.Provider
      value={{
        items: snapshot.items,
        isReady: snapshot.isReady,
        addCourse: addCourseToCart,
        removeCourse: removeCourseFromCart,
      }}
    >
      {children}
    </CourseCartContext.Provider>
  );
}

export function useCourseCart() {
  const context = useContext(CourseCartContext);
  if (!context) {
    throw new Error("useCourseCart must be used within CourseCartProvider.");
  }

  return context;
}
