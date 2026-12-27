import { Link } from "react-router-dom";
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <PageShell>
    <div className="wrap max-w-xl space-y-4 py-20 text-center">
      <h1 className="page-title">Page not found</h1>
      <p className="text-muted-foreground">The page you were looking for is not here.</p>
      <Button asChild><Link to="/">Go home</Link></Button>
    </div>
  </PageShell>
);

export default NotFound;
