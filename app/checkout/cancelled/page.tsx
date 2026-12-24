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

export default function CheckoutCancelledPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Checkout cancelled</CardTitle>
            <CardDescription>
              No order was completed. Your course is still in the cart.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link
              href="/cart"
              className={buttonVariants({ variant: "outline" })}
            >
              Back to cart
            </Link>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
