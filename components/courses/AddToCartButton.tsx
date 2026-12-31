"use client";

import { Check, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCourseCart } from "@/components/courses/CourseCartProvider";
import type { Course } from "@/lib/validators/course.validation";

export default function AddToCartButton({ course }: { course: Course }) {
  const { items, isReady, addCourse } = useCourseCart();
  const isAdded =
    isReady && items.some((item) => item.id === course.id);

  const handleAdd = () => {
    try {
      if (addCourse(course)) {
        toast.success("Course added to cart.");
      } else {
        toast.info("This course is already in your cart.");
      }
    } catch (error) {
      console.error("Could not add course to cart:", error);
      toast.error("Could not save this course to your cart.");
    }
  };

  return (
    <Button
      type="button"
      className="w-full"
      variant={isAdded ? "secondary" : "default"}
      disabled={!isReady || isAdded}
      onClick={handleAdd}
    >
      {isAdded ? (
        <>
          <Check aria-hidden="true" />
          Added to cart
        </>
      ) : (
        <>
          <ShoppingCart aria-hidden="true" />
          Add to cart
        </>
      )}
    </Button>
  );
}
