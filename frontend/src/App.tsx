import { Route, Routes } from "react-router-dom";
import { Seo } from "./components/Seo";
import { ToastProvider } from "./components/ToastProvider";
import { RequireAdmin } from "./components/admin/RequireAdmin";
import { AdminLayout } from "./layouts/AdminLayout";
import { PublicLayout } from "./layouts/PublicLayout";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { ExperiencePage } from "./pages/ExperiencePage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ResumePage } from "./pages/ResumePage";
import { ServicesPage } from "./pages/ServicesPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminExperiencePage } from "./pages/admin/AdminExperiencePage";
import { AdminHomePage } from "./pages/admin/AdminHomePage";
import { AdminInquiriesPage } from "./pages/admin/AdminInquiriesPage";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { AdminProjectsPage } from "./pages/admin/AdminProjectsPage";
import { AdminResumePage } from "./pages/admin/AdminResumePage";
import { AdminServicesPage } from "./pages/admin/AdminServicesPage";
import { AdminTestimonialsPage } from "./pages/admin/AdminTestimonialsPage";

const publicPages = [
  { path: "/about", title: "About", description: "Learn about Danish MD’s background in full-stack development and AI.", Page: AboutPage },
  { path: "/projects", title: "Projects", description: "Explore AI and full-stack projects, with case studies, source code, and live demos.", Page: ProjectsPage },
  { path: "/experience", title: "Experience", description: "Browse Danish MD’s work experience, education, and certifications.", Page: ExperiencePage },
  { path: "/services", title: "Services", description: "Learn about web development, backend integration, and AI development services.", Page: ServicesPage },
  { path: "/resume", title: "Résumé", description: "Review Danish MD’s skills and experience, and download the PDF résumé.", Page: ResumePage },
  { path: "/testimonials", title: "Testimonials", description: "Read feedback from people who have worked with Danish MD.", Page: TestimonialsPage },
  { path: "/contact", title: "Contact", description: "Contact Danish MD about hiring, freelance development, or a project.", Page: ContactPage },
];

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<><Seo /><HomePage /></>} />
          {publicPages.map(({ path, title, description, Page }) => (
            <Route key={path} path={path} element={<><Seo path={path} title={`${title} — Danish MD`} description={description} /><Page /></>} />
          ))}
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route element={<RequireAdmin />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="home" element={<AdminHomePage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route path="experience" element={<AdminExperiencePage />} />
            <Route path="resume" element={<AdminResumePage />} />
            <Route path="inquiries" element={<AdminInquiriesPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="testimonials" element={<AdminTestimonialsPage />} />
          </Route>
        </Route>
      </Routes>
    </ToastProvider>
  );
}
