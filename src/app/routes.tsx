import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Music from "./pages/Music";
import Licensing from "./pages/Licensing";

export const router = createBrowserRouter([
  { path: "/about", Component: About },
  { path: "/portfolio", Component: Portfolio },
  { path: "/projects/:slug", Component: ProjectDetail },
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/projects",
    Component: Projects,
  },
  {
    path: "/services",
    Component: Services,
  },
  {
    path: "/music",
    Component: Music,
  },
  {
    path: "/licensing",
    Component: Licensing,
  },
  {
    path: "/contact",
    Component: Contact,
  },
  {
    path: "/blog",
    Component: Blog,
  },
  {
    path: "/blog/:slug",
    Component: BlogPost,
  },
]);
