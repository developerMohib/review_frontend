import { courseSchema, type Course } from "@/lib/validators/course.validation";

const storageKey = "coderabbit-course-cart";

export interface CourseCartSnapshot {
  items: Course[];
  isReady: boolean;
  error?: string;
}

const serverSnapshot: CourseCartSnapshot = {
  items: [],
  isReady: false,
};

let snapshot = serverSnapshot;
let hasLoaded = false;
const subscribers = new Set<() => void>();

const readSavedCart = (): Course[] => {
  const savedCart = localStorage.getItem(storageKey);
  if (!savedCart) {
    return [];
  }

  const parsed: unknown = JSON.parse(savedCart);
  if (!Array.isArray(parsed)) {
    throw new Error("Saved cart data is not a course list.");
  }

  return parsed.map((item) => courseSchema.parse(item));
};

const loadCart = () => {
  if (hasLoaded || typeof window === "undefined") {
    return snapshot;
  }

  hasLoaded = true;
  try {
    snapshot = { items: readSavedCart(), isReady: true };
  } catch (error) {
    console.error("Could not restore the course cart:", error);
    snapshot = {
      items: [],
      isReady: true,
      error: "Your saved cart could not be loaded.",
    };
    try {
      localStorage.removeItem(storageKey);
    } catch (storageError) {
      console.error("Could not clear invalid cart data:", storageError);
    }
  }

  return snapshot;
};

const notifySubscribers = () => {
  for (const subscriber of subscribers) {
    subscriber();
  }
};

export const getCourseCartSnapshot = () => loadCart();
export const getServerCourseCartSnapshot = () => serverSnapshot;

export const subscribeToCourseCart = (subscriber: () => void) => {
  subscribers.add(subscriber);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) {
      hasLoaded = false;
      loadCart();
      notifySubscribers();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    subscribers.delete(subscriber);
    window.removeEventListener("storage", handleStorage);
  };
};

const saveCart = (items: Course[]) => {
  localStorage.setItem(storageKey, JSON.stringify(items));
  snapshot = { items, isReady: true };
  hasLoaded = true;
  notifySubscribers();
};

export const addCourseToCart = (course: Course) => {
  const items = getCourseCartSnapshot().items;
  if (items.some((item) => item.id === course.id)) {
    return false;
  }

  saveCart([...items, course]);
  return true;
};

export const removeCourseFromCart = (courseId: string) => {
  const items = getCourseCartSnapshot().items;
  const remainingItems = items.filter((course) => course.id !== courseId);
  if (remainingItems.length !== items.length) {
    saveCart(remainingItems);
  }
};
