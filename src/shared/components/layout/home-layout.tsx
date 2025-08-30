import { Outlet } from "react-router-dom";
import { ModeToggle } from "../ui/mode-toggle";
import Sidebar from "./sidebar";

function HomeLayout() {
  return (
    <>
      {/* <ModeToggle /> */}
      <Sidebar>
        <Outlet />
      </Sidebar>
    </>
  );
}

export default HomeLayout;
