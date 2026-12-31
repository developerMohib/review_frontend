import { redirect } from "next/navigation";

import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { getCurrentUser } from "@/lib/apiServices/authService";

import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = async ({
  children,
}: DashboardLayoutProps) => {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    redirect("/login");
  }

  return (
    <Card className="flex h-screen w-full flex-row gap-0 overflow-hidden rounded-none border-0 bg-background p-0 shadow-none">

      {/* Sidebar */}
      <Card
        className="fixed inset-y-0 left-0 z-40 hidden w-64 rounded-none border-r bg-card shadow-none md:flex"
      >
        <ScrollArea className="h-full w-full">
          <Sidebar currentUser={currentUser} />
        </ScrollArea>
      </Card>

      {/* Main Content */}
      <Card
        className="ml-0 flex min-w-0 flex-1 flex-col gap-0 overflow-hidden rounded-none border-0 bg-background p-0 shadow-none md:ml-64"
      >

        <DashboardHeader currentUser={currentUser} />

        {/* Scrollable Main Content */}
        <ScrollArea className="min-h-0 flex-1">
          <CardContent className="p-4 md:p-6 lg:p-8">
            {children}
          </CardContent>
        </ScrollArea>

      </Card>
    </Card>
  );
};

export default DashboardLayout;
