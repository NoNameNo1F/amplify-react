import { Lock } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

export function AccessDeniedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-yellow-400/20 text-yellow-600">
            <Lock className="w-6 h-6" />
          </div>
          <CardTitle className="mt-4">Access denied</CardTitle>
          <CardDescription>
            You don’t have permission to view this page.
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-6 flex flex-col items-center gap-4">
          <p className="text-sm text-muted-foreground text-center">
            If you think this is a mistake, contact your administrator or
            request access.
          </p>

          <div className="flex gap-3 mt-2">
            <Link to="/" aria-label="Go to homepage">
              <Button variant="default">Back to Home</Button>
            </Link>

            <Link to="/request-access" aria-label="Request access">
              <Button variant="outline">Request access</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
