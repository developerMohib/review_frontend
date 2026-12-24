import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import CourseCard from "@/components/courses/CourseCard";
import SiteHeader from "@/components/courses/SiteHeader";
import { getPublicCourses } from "@/lib/apiServices/courseService";
import type { Course } from "@/lib/validators/course.validation";

export default async function HomePage() {
  let courses: Course[] = [];
  let errorMessage = "";

  try {
    courses = await getPublicCourses();
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Could not load courses.";
  }

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b bg-gradient-to-br from-orange-50 via-background to-amber-50 dark:from-orange-950/30 dark:to-background">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-8">
            <div className="space-y-6">
              <Badge variant="secondary" className="gap-2">
                <GraduationCap className="size-4" aria-hidden="true" />
                Learn with CodeRabbit
              </Badge>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  Practical courses.
                  <span className="text-primary"> Real progress.</span>
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground">
                  Browse a course, add it to your cart, and checkout securely
                  when you are ready.
                </p>
              </div>
              <Link
                href="#courses"
                className={buttonVariants({
                  size: "lg",
                  className: "gap-2",
                })}
              >
                Explore courses
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="hidden justify-center lg:flex">
              <div className="flex size-64 items-center justify-center rounded-full bg-primary/10 text-primary">
                <BookOpen className="size-28" strokeWidth={1.2} />
              </div>
            </div>
          </div>
        </section>

        <section
          id="courses"
          aria-labelledby="courses-heading"
          className="mx-auto w-full max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8"
        >
          <header className="space-y-2">
            <p className="text-sm font-semibold text-primary">Course catalog</p>
            <h2 id="courses-heading" className="text-3xl font-bold tracking-tight">
              Find your next course
            </h2>
            <p className="text-muted-foreground">
              Add a course to your cart. Sign in only when you continue to
              checkout.
            </p>
          </header>

          {errorMessage ? (
            <Card>
              <CardContent className="p-8">
                <CardTitle>Courses are unavailable</CardTitle>
                <CardDescription className="mt-2" role="alert">
                  {errorMessage}
                </CardDescription>
              </CardContent>
            </Card>
          ) : courses?.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <CardTitle>No published courses yet</CardTitle>
                <CardDescription className="mt-2">
                  Please check back soon for new courses.
                </CardDescription>
              </CardContent>
            </Card>
          )}
        </section>
      </main>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        CodeRabbit Courses
      </footer>
    </>
  );
}
