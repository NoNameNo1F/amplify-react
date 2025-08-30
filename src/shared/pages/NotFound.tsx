
import { AlertTriangle, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <Card className="max-w-lg w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-indigo-600 text-white">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <CardTitle className="mt-4">Page not found</CardTitle>
          <CardDescription>
            We couldn’t find the page you were looking for.
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-6 flex flex-col items-center gap-4">
          <p className="text-sm text-muted-foreground text-center">
            The link you followed may be broken, or the page may have been
            removed. Try going back to the home page.
          </p>

          <div className="flex gap-3 mt-2">
            <Link to="/" aria-label="Go to homepage">
              <Button variant="default" size="lg">
                <Home className="w-4 h-4 mr-2" />
                Go to Home
              </Button>
            </Link>

            <Link to="/support" aria-label="Contact support">
              <Button variant="outline" size="lg">
                Contact Support
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
