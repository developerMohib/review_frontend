import Link from "next/link";
import { redirect } from "next/navigation";
import SiteHeader from "@/components/courses/SiteHeader";
import CheckoutForm from "@/components/courses/CheckoutForm";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPublicCourse } from "@/lib/apiServices/courseService";
import { getCurrentUser } from "@/lib/apiServices/authService";

interface CheckoutPageProps {
  searchParams: Promise<{ courseId?: string | string[] }>;
}

export default async function CheckoutPage({
  searchParams,
}: CheckoutPageProps) {
  const params = await searchParams;
  const courseId = typeof params.courseId === "string" ? params.courseId : "";

  if (!courseId) {
    redirect("/cart");
  }

  const returnPath = `/checkout?courseId=${encodeURIComponent(courseId)}`;
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(returnPath)}`);
  }

  if (user.role !== "student") {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
          <Card>
            <CardHeader>
              <CardTitle>Student account required</CardTitle>
              <CardDescription>
                Only student accounts can purchase courses.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/" className={buttonVariants()}>
                Browse courses
              </Link>
            </CardContent>
          </Card>
        </main>
      </>
    );
  }

  const course = await getPublicCourse(courseId);
  if (!course) {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
          <Card>
            <CardHeader>
              <CardTitle>Course unavailable</CardTitle>
              <CardDescription>
                This course is no longer published or could not be found.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/cart"
                className={buttonVariants({ variant: "outline" })}
              >
                Return to cart
              </Link>
            </CardContent>
          </Card>
        </main>
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-7 px-4 py-10 sm:px-6 lg:px-8">
        <header className="space-y-2">
          <p className="text-sm font-medium text-primary">Secure checkout</p>
          <h1 className="text-3xl font-bold tracking-tight">Complete your order</h1>
          <p className="text-muted-foreground">
            Signed in as {user.email}
          </p>
        </header>
        <CheckoutForm course={course} student={user} />
      </main>
    </>
  );
}
