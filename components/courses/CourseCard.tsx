import { BookOpen, UserRound } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AddToCartButton from "@/components/courses/AddToCartButton";
import { formatCoursePrice } from "@/lib/course-utils";
import type { Course } from "@/lib/validators/course.validation";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-orange-100 via-amber-50 to-background text-primary dark:from-orange-950 dark:via-amber-950/40">
        <BookOpen className="size-14" strokeWidth={1.4} aria-hidden="true" />
      </div>
      <CardHeader className="flex-1">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="secondary">{course.category}</Badge>
          <span className="font-semibold">
            {formatCoursePrice(course.price)}
          </span>
        </div>
        <CardTitle className="pt-2 text-lg">{course.title}</CardTitle>
        <CardDescription className="line-clamp-3">
          {course.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <UserRound className="size-4" aria-hidden="true" />
          {course.mentor.name}
        </p>
        <AddToCartButton course={course} />
      </CardContent>
    </Card>
  );
}
