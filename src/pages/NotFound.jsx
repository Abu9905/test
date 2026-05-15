import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="font-display text-[8rem] sm:text-[10rem] leading-none text-cobalt/20 select-none">
          404
        </div>
        <h1 className="mt-2 display-md text-ink">Page not found</h1>
        <p className="mt-4 text-muted-foreground text-sm max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink text-paper px-6 py-3.5 label-mono hover:bg-cobalt-deep hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
