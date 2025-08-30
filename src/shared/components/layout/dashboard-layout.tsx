import { Outlet } from "react-router-dom";
import { ModeToggle } from "../ui/mode-toggle";
import Sidebar from "./sidebar";

function DashboardLayout() {
    return (
      <>
        <ModeToggle />
        <Sidebar>
            <Outlet />
        </Sidebar>
      </>
    );
}

export default DashboardLayout;
