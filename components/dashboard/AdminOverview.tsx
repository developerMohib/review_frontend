"use client";

import { useEffect, useState } from "react";
import {
  Ban,
  GraduationCap,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { getAdminUsers, updateAdminUser } from "@/lib/apiServices/userService";
import {
  userRoleSchema,
  type AdminUser,
  type UserRole,
} from "@/lib/validators/user.validation";

const roleLabels: Record<UserRole, string> = {
  student: "Student",
  mentor: "Mentor",
  admin: "Admin",
};

const formatDate = (value?: string) => {
  if (!value) {
    return "—";
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
};

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export default function AdminOverview({
  pageTitle = "Admin dashboard",
}: {
  pageTitle?: string;
}) {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    getAdminUsers()
      .then((loadedUsers) => {
        if (isMounted) {
          setUsers(loadedUsers);
        }
      })
      .catch((error: unknown) => {
        if (isMounted) {
          setLoadError(getErrorMessage(error, "Could not load users."));
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const retryLoadUsers = () => {
    setIsLoading(true);
    setLoadError(null);
    getAdminUsers()
      .then(setUsers)
      .catch((error: unknown) => {
        setLoadError(getErrorMessage(error, "Could not load users."));
      })
      .finally(() => setIsLoading(false));
  };

  const updateUser = async (
    userId: string,
    input: { role?: UserRole; isActive?: boolean },
  ) => {
    setIsSaving(true);
    setActionError(null);

    try {
      const updatedUser = await updateAdminUser(userId, input);
      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === updatedUser.id ? updatedUser : user,
        ),
      );
    } catch (error) {
      setActionError(getErrorMessage(error, "Could not update this user."));
    } finally {
      setIsSaving(false);
    }
  };

  const stats = [
    {
      label: "Total users",
      value: users.length,
      icon: Users,
      style: "bg-primary/10 text-primary",
    },
    {
      label: "Students",
      value: users.filter((user) => user.role === "student").length,
      icon: GraduationCap,
      style: "bg-blue-500/10 text-blue-600",
    },
    {
      label: "Mentors",
      value: users.filter((user) => user.role === "mentor").length,
      icon: ShieldCheck,
      style: "bg-violet-500/10 text-violet-600",
    },
    {
      label: "Admins",
      value: users.filter((user) => user.role === "admin").length,
      icon: Shield,
      style: "bg-amber-500/10 text-amber-600",
    },
    {
      label: "Blocked",
      value: users.filter((user) => !user.isActive).length,
      icon: Ban,
      style: "bg-destructive/10 text-destructive",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{pageTitle}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review accounts and manage access to the platform.
        </p>
      </div>

      {loadError && (
        <Alert variant="destructive">
          <AlertTitle>Could not load users</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
            <span>{loadError}</span>
            <Button type="button" size="sm" variant="outline" onClick={retryLoadUsers}>
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {!loadError && actionError && (
        <Alert variant="destructive">
          <AlertTitle>Update failed</AlertTitle>
          <AlertDescription>{actionError}</AlertDescription>
        </Alert>
      )}

      {!loadError && (
        <>
          <section
            aria-label="User statistics"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5"
          >
            {stats.map(({ label, value, icon: Icon, style }) => (
              <Card key={label}>
                <CardContent className="flex items-center justify-between gap-4 p-5">
                  <div className="space-y-1">
                    <CardDescription>{label}</CardDescription>
                    {isLoading ? (
                      <Skeleton className="h-8 w-16" />
                    ) : (
                      <CardTitle className="text-3xl font-bold">
                        {value}
                      </CardTitle>
                    )}
                  </div>
                  <span
                    className={`flex size-11 items-center justify-center rounded-lg ${style}`}
                  >
                    <Icon className="size-5" />
                  </span>
                </CardContent>
              </Card>
            ))}
          </section>

          <Card>
            <CardHeader>
              <CardTitle>User accounts</CardTitle>
              <CardDescription>
                Change account roles or block and restore access.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead className="hidden sm:table-cell">Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Joined</TableHead>
                    <TableHead className="text-right">Access</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading &&
                    Array.from({ length: 4 }, (_, index) => (
                      <TableRow key={index}>
                        <TableCell colSpan={6}>
                          <Skeleton className="h-8 w-full" />
                        </TableCell>
                      </TableRow>
                    ))}

                  {!isLoading && users.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="h-32 text-center text-muted-foreground"
                      >
                        No user accounts found.
                      </TableCell>
                    </TableRow>
                  )}

                  {!isLoading &&
                    users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="min-w-36 font-medium">
                          {user.name}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          {user.email}
                        </TableCell>
                        <TableCell>
                          <label className="sr-only" htmlFor={`role-${user.id}`}>
                            Role for {user.name}
                          </label>
                          <select
                            id={`role-${user.id}`}
                            value={user.role}
                            disabled={isSaving}
                            onChange={(event) => {
                              const role = userRoleSchema.safeParse(
                                event.currentTarget.value,
                              );
                              if (role.success && role.data !== user.role) {
                                void updateUser(user.id, { role: role.data });
                              }
                            }}
                            className="h-9 rounded-md border border-input bg-background px-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {Object.entries(roleLabels).map(([role, label]) => (
                              <option key={role} value={role}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={user.isActive ? "secondary" : "destructive"}
                          >
                            {user.isActive ? "Active" : "Blocked"}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {formatDate(user.createdAt)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            type="button"
                            size="sm"
                            variant={user.isActive ? "destructive" : "outline"}
                            disabled={isSaving}
                            onClick={() =>
                              void updateUser(user.id, {
                                isActive: !user.isActive,
                              })
                            }
                          >
                            {user.isActive ? "Block" : "Unblock"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
