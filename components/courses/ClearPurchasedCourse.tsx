"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { useCourseCart } from "@/components/courses/CourseCartProvider";

export default function ClearPurchasedCourse({
  courseId,
}: {
  courseId: string;
}) {
  const { removeCourse } = useCourseCart();

  useEffect(() => {
    try {
      removeCourse(courseId);
    } catch (error) {
      console.error("Could not remove purchased course from cart:", error);
      toast.error("The purchase is complete, but the cart could not be updated.");
    }
  }, [courseId, removeCourse]);

  return null;
}
