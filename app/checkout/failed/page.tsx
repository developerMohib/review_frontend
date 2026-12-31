import Link from "next/link";
import SiteHeader from "@/components/courses/SiteHeader";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CheckoutFailedPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Payment was not completed</CardTitle>
            <CardDescription>
              Your order is not marked as paid. You can try checkout again from
              your cart.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/cart" className={buttonVariants()}>
              Return to cart
            </Link>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
