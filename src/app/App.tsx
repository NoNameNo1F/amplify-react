import SignInCallbackPage from "@/features/auth/pages/SignInCallback";
import { BrandListPage } from "@/features/brands/pages";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import { TaskListPage } from "@/features/tasks/pages";
import { DashboardLayout, HomeLayout } from "@/shared/components/layout";
import { AccessDeniedPage, HomePage, NotFoundPage } from "@/shared/pages";
// import HomeCalendar from "@/shared/pages/home/HomeCalendar";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route index element={<HomePage />} />
          <Route path="tasks">
            <Route index element={<TaskListPage />} />
            {/* <Route path="create" element={<CategoryCreatePage />} />
                <Route path="edit/:id" element={<EditCategoryPage />} /> */}
          </Route>
          <Route path="brands">
            <Route index element={<BrandListPage />} />
          </Route>
        </Route>

        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="brands">
            <Route index element={<BrandListPage />} />
          </Route>
        </Route>

        <Route path="/auth/callback" element={<SignInCallbackPage />} />
        <Route path="/access-denied" element={<AccessDeniedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
