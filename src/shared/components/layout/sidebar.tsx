import { Separator } from "@radix-ui/react-dropdown-menu";
import { SidebarLeft } from "../sidebar-left";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "../ui/breadcrumb";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "../ui/sidebar";

export default function Sidebar({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <SidebarProvider>
        <SidebarLeft />
        <div className="flex flex-1 flex-col overflow-y-auto">
          <SidebarInset>
            <header className="bg-background sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b px-4">
              <div className="flex flex-1 items-center gap-2">
                <SidebarTrigger />
                <Separator
                  orientation="vertical"
                  className="mr-2 data-[orientation=vertical]:h-4"
                />
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbPage className="line-clamp-1">
                        My Notes
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
            </header>
            <main className="flex-1 p-4 md:px-6">{children}</main>
          </SidebarInset>
        </div>
        {/* <SidebarRight /> */}
      </SidebarProvider>
    </div>
  );
}
