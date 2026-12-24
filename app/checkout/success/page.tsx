import Link from "next/link";
import { redirect } from "next/navigation";
import { BadgeCheck, BookOpen } from "lucide-react";
import ClearPurchasedCourse from "@/components/courses/ClearPurchasedCourse";
import SiteHeader from "@/components/courses/SiteHeader";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getStudentCourseOrder } from "@/lib/apiServices/checkoutService";
import { getCurrentUser } from "@/lib/apiServices/authService";
import { formatCoursePrice } from "@/lib/course-utils";

interface CheckoutSuccessPageProps {
  searchParams: Promise<{
    bookingId?: string | string[];
    courseId?: string | string[];
  }>;
}

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  const params = await searchParams;
  const bookingId =
    typeof params.bookingId === "string" ? params.bookingId : "";
  const courseId = typeof params.courseId === "string" ? params.courseId : "";

  if (!bookingId) {
    return <PaymentResult message="Order reference was not provided." />;
  }

  const user = await getCurrentUser();
  if (!user) {
    const callbackUrl = `/checkout/success?bookingId=${encodeURIComponent(bookingId)}&courseId=${encodeURIComponent(courseId)}`;
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  if (user.role !== "student") {
    return <PaymentResult message="This order belongs to a student account." />;
  }

  const booking = await getStudentCourseOrder(bookingId);
  if (!booking || booking.status !== "paid") {
    return (
      <PaymentResult message="We could not confirm a completed payment for this order." />
    );
  }

  return (
    <>
      <SiteHeader />
      {courseId && <ClearPurchasedCourse courseId={courseId} />}
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
        <Card>
          <CardHeader className="items-center text-center">
            <BadgeCheck className="size-14 text-green-600" aria-hidden="true" />
            <CardTitle className="text-2xl">Order complete</CardTitle>
            <p className="text-sm text-muted-foreground">
              Payment verified. You have purchased this course.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 rounded-lg border p-4">
              <BookOpen className="mt-1 size-5 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{booking.course.title}</p>
                <p className="text-sm text-muted-foreground">
                  {booking.course.category}
                </p>
              </div>
              <p className="font-semibold">
                {formatCoursePrice(booking.amount)}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Order reference: {booking.id}
            </p>
            <Link href="/" className={buttonVariants({ className: "w-full" })}>
              Browse more courses
            </Link>
          </CardContent>
        </Card>
      </main>
    </>
  );
}

function PaymentResult({ message }: { message: string }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Order not confirmed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{message}</p>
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
