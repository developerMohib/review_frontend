"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useCourseCart } from "@/components/courses/CourseCartProvider";

export default function CartLink() {
  const { items, isReady } = useCourseCart();

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${items.length} courses`}
      className={buttonVariants({ variant: "outline", className: "gap-2" })}
    >
      <ShoppingCart aria-hidden="true" />
      Cart
      {isReady && items.length > 0 && (
        <Badge variant="secondary">{items.length}</Badge>
      )}
    </Link>
  );
}
