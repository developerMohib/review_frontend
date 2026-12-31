import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Service, ServiceQuery } from "@/lib/validators/service.validation";

interface ServiceCatalogProps {
  services: Service[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  query: ServiceQuery;
}

const pageUrl = (page: number, query: ServiceQuery) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(query.limit),
    sortBy: query.sortBy,
    sortOrder: query.sortOrder,
  });
  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category", query.category);

  return `/services?${params.toString()}`;
};

export default function ServiceCatalog({
  services,
  pagination,
  query,
}: ServiceCatalogProps) {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-2">
        <Badge variant="secondary">Mentor marketplace</Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Find a mentor service
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Explore coaching and review services, compare options, and find a time
          that works for you.
        </p>
      </header>

      <form
        action="/services"
        method="GET"
        className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <input type="hidden" name="limit" value={query.limit} />
        <label className="space-y-1 text-sm lg:col-span-2">
          <span className="font-medium">Search</span>
          <input
            name="search"
            defaultValue={query.search}
            placeholder="Search services or mentors"
            className="h-10 w-full rounded-md border border-input bg-background px-3"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium">Category</span>
          <input
            name="category"
            defaultValue={query.category}
            placeholder="e.g. Frontend"
            className="h-10 w-full rounded-md border border-input bg-background px-3"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium">Sort by</span>
          <select
            name="sortBy"
            defaultValue={query.sortBy}
            className="h-10 w-full rounded-md border border-input bg-background px-3"
          >
            <option value="createdAt">Recently added</option>
            <option value="title">Service name</option>
            <option value="price">Price</option>
          </select>
        </label>
        <div className="flex items-end gap-2">
          <label className="sr-only" htmlFor="sortOrder">
            Sort order
          </label>
          <select
            id="sortOrder"
            name="sortOrder"
            defaultValue={query.sortOrder}
            className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
          <Button type="submit">Apply</Button>
        </div>
      </form>

      <section aria-label="Services" className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {pagination.total} {pagination.total === 1 ? "service" : "services"}
          {query.category ? ` in ${query.category}` : ""}
        </p>

        {services.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <CardTitle>No services found</CardTitle>
              <CardDescription className="mt-2">
                Try another search or clear the category filter.
              </CardDescription>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <Card key={service.id} className="flex h-full flex-col">
                <CardHeader className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <Badge variant="outline">{service.category}</Badge>
                  </div>
                  <CardDescription className="line-clamp-3">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-4">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-muted-foreground">
                      {service.mentor.user.name}
                    </span>
                    <span className="font-semibold">
                      {service.price.toFixed(2)}
                    </span>
                  </div>
                  <Button
                    render={
                      <Link
                        href={`/services/${encodeURIComponent(service.id)}`}
                      />
                    }
                    className="w-full"
                  >
                    View details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {pagination.totalPages > 1 && (
        <nav
          aria-label="Service pages"
          className="flex items-center justify-between gap-4 border-t pt-4"
        >
          <p className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <Button
              render={
                <Link
                  href={pageUrl(Math.max(1, pagination.page - 1), query)}
                  aria-disabled={pagination.page <= 1}
                  tabIndex={pagination.page <= 1 ? -1 : undefined}
                />
              }
              variant="outline"
              disabled={pagination.page <= 1}
              className={pagination.page <= 1 ? "pointer-events-none opacity-50" : ""}
            >
              Previous
            </Button>
            <Button
              render={
                <Link
                  href={pageUrl(
                    Math.min(pagination.totalPages, pagination.page + 1),
                    query,
                  )}
                  aria-disabled={pagination.page >= pagination.totalPages}
                  tabIndex={
                    pagination.page >= pagination.totalPages ? -1 : undefined
                  }
                />
              }
              variant="outline"
              disabled={pagination.page >= pagination.totalPages}
              className={
                pagination.page >= pagination.totalPages
                  ? "pointer-events-none opacity-50"
                  : ""
              }
            >
              Next
            </Button>
          </div>
        </nav>
      )}
    </main>
  );
}
