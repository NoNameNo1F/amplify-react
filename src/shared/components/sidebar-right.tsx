import { Plus } from "lucide-react";
import * as React from "react";

import { Calendars } from "@/shared/components/calendars";
import { DatePicker } from "@/shared/components/date-picker";
import { NavUser } from "@/shared/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/shared/components/ui/sidebar";

import { useAuth } from "react-oidc-context";
import { Button } from "./ui/button";

const data = {
  calendars: [
    {
      name: "My Calendars",
      items: ["Personal", "Work", "Family"],
    },
    {
      name: "Favorites",
      items: ["Holidays", "Birthdays"],
    },
    {
      name: "Other",
      items: ["Travel", "Reminders", "Deadlines"],
    },
  ],
};

export function SidebarRight({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const auth = useAuth();
  const userProfile = auth.user?.profile;
  const userData = {
    name: userProfile?.name ?? "Anonymous",
    email: userProfile?.email ?? "unknown@example.com",
    avatar:
      userProfile?.picture ??
      `https://avatar.iran.liara.run/username?username=Scott+Wilson`,
  };

  const handleLogin = () => {
    auth.signinRedirect();
  };
  return (
    <Sidebar
      collapsible="offcanvas"
      className="sticky top-0 h-svh border-l lg:flex"
      {...props}
    >
      <SidebarHeader className="border-sidebar-border h-16 border-b">
        {auth.isAuthenticated ? (
          <NavUser user={userData} />
        ) : (
          <Button onClick={handleLogin}>Login</Button>
        )}
      </SidebarHeader>
      <SidebarContent>
        <DatePicker />
        <SidebarSeparator className="mx-0" />
        {/* <Calendars calendars={data.calendars} /> */}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Plus />
              <span>New Calendar</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
