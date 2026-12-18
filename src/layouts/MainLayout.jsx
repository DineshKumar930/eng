import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import FloatingHelp from "../components/FloatingHelp";
import "./MainLayout.css";

export default function MainLayout() {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <motion.div
          key={window.location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <FloatingHelp />
      <ScrollToTop />
    </div>
  );
}