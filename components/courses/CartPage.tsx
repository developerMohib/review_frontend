"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import SiteHeader from "@/components/courses/SiteHeader";
import { useCourseCart } from "@/components/courses/CourseCartProvider";
import { formatCoursePrice } from "@/lib/course-utils";

export default function CartPage() {
  const { items, isReady, removeCourse } = useCourseCart();
  const handleRemove = (courseId: string) => {
    try {
      removeCourse(courseId);
    } catch (error) {
      console.error("Could not remove course from cart:", error);
      toast.error("Could not update your cart.");
    }
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <header className="space-y-2">
          <p className="text-sm font-medium text-primary">Your selection</p>
          <h1 className="text-3xl font-bold tracking-tight">Shopping cart</h1>
          <p className="text-muted-foreground">
            Checkout each course securely with SSLCommerz.
          </p>
        </header>

        {!isReady ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              Loading your cart…
            </CardContent>
          </Card>
        ) : items.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
              <BookOpen className="size-10 text-muted-foreground" />
              <div>
                <CardTitle>Your cart is empty</CardTitle>
                <CardDescription className="mt-2">
                  Browse the course list and add a course before checkout.
                </CardDescription>
              </div>
              <Link href="/" className={buttonVariants()}>
                Browse courses
                <ArrowRight />
              </Link>
            </CardContent>
          </Card>
        ) : (
          <section aria-label="Courses in your cart" className="space-y-4">
            {items.map((course) => (
              <Card
                key={course.id}
                className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center"
              >
                <CardHeader className="p-0">
                  <p className="text-sm text-muted-foreground">
                    {course.category}
                  </p>
                  <CardTitle>{course.title}</CardTitle>
                  <CardDescription>{course.mentor.name}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center gap-3 p-0">
                  <span className="mr-auto font-semibold sm:mr-2">
                    {formatCoursePrice(course.price)}
                  </span>
                  <Button
                    variant="outline"
                    onClick={() => handleRemove(course.id)}
                  >
                    <Trash2 aria-hidden="true" />
                    Remove
                  </Button>
                  <Link
                    href={`/checkout?courseId=${encodeURIComponent(course.id)}`}
                    className={buttonVariants()}
                  >
                    Checkout
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </section>
        )}
      </main>
    </>
  );
}
