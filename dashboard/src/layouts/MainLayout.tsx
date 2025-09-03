import { Outlet } from "react-router-dom";
import RequireAuth from "../components/RequireAuth";
import Sidebar from "../components/Sidebar";

function MainLayout() {
  return (
    <RequireAuth>
      <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
        <Sidebar>
          <Outlet />
        </Sidebar>
      </div>
    </RequireAuth>
  );
}

export default MainLayout;
