import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="mt-auto border-t bg-muted">
    <div className="wrap space-y-4 py-10 text-sm text-muted-foreground">
      <p className="font-bold text-foreground">Important disclaimer</p>
      <p className="max-w-3xl leading-relaxed">
        Adiyogi Wellness offers AI-powered self-care support and is not a substitute for professional therapy or medical
        advice. Our platform does not involve counselors or medical professionals. For urgent mental health needs or
        clinical conditions, please consult a licensed healthcare provider or contact emergency services immediately.
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p>© {new Date().getFullYear()} Adiyogi Wellness. Built by Arpan Charola.</p>
        <nav aria-label="Footer" className="flex gap-4">
          <Link to="/" className="hover:text-primary">Home</Link>
          <Link to="/about" className="hover:text-primary">About</Link>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
