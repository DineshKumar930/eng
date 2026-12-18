import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "./FloatingHelp.css";

export default function FloatingHelp() {
  return (
    <Link to="/about" className="floating-help" aria-label="Get help">
      <MessageCircle size={22} />
      <span>Need help?</span>
    </Link>
  );
}