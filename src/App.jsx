import "./App.css";
import Home from "./Pages/Home";
import { Route, Routes, useLocation } from "react-router-dom";
import Blog from "./Pages/Blog";
import Portfolio from "./Pages/Portfolio";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Navbar from "./components/Navbar";
import Singleblog from "./Pages/Singleblog";
import Fotter from "./components/Fotter";
import ScrollToTop from "./components/ScrollToTop";
import SignupPage from "./Pages/SignupPage";
import LoginPage from "./Pages/LoginPage";
import Profilepage from "./Pages/Profilepage";
import Addblog from "./Pages/Addblog";
import Verfiyotp from "./Pages/Verfiyotp";
import { Toaster } from "react-hot-toast";
import Auth from "./utils/Auth";

function App() {
  const location = useLocation();
  const path = location.pathname.split("/")[1];
  const hideNavbar = ["login", "signup", "verifyotp", "updateblog"].includes(path);
  const hideFooter = [
    "login",
    "signup",
    "verifyotp",
    "addblog",
    "updateblog",
  ].includes(path);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#18181b",
            color: "#fafaf9",
            fontSize: "13px",
            borderRadius: "10px",
          },
        }}
      />
      <ScrollToTop />

      {!hideNavbar && <Navbar />}

      <main key={location.pathname} className="flex-1 page-transition">
        <Routes location={location}>
          {/* Auth routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/verifyotp" element={<Verfiyotp />} />

          {/* Public routes */}
          <Route path="/">
            <Route index element={<Home />} />
            <Route path="category" element={<Home />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:id" element={<Singleblog />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />

            {/* Protected routes */}
            <Route element={<Auth />}>
              <Route path="profile" element={<Profilepage />} />
              <Route path="updateblog/:id" element={<Addblog />} />
              <Route path="addblog" element={<Addblog />} />
            </Route>
          </Route>
        </Routes>
      </main>

      {!hideFooter && <Fotter />}
    </div>
  );
}

export default App;
