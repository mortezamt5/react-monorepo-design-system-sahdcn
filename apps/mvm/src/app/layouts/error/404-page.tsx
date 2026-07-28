import { House, TriangleAlert } from '@repo/icons';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full items-center justify-center">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
          <TriangleAlert className="h-12 w-12 text-primary" />
        </div>

        <div className="text-7xl font-bold tracking-tight">404</div>

        <h1 className="mt-4 text-2xl font-semibold">Page Not Found</h1>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The page you are looking for doesn't exist, has been moved, or the URL is incorrect.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="
              inline-flex
              h-11
              items-center
              gap-2
              rounded-xl
              bg-primary
              px-5
              text-sm
              font-medium
              text-primary-foreground
              transition-all
              hover:opacity-90
            "
          >
            <House className="h-4 w-4" />
            Go to Dashboard
          </button>

          <button
            onClick={() => navigate(-1)}
            className="
              inline-flex
              h-11
              items-center
              rounded-xl
              border
              border-border
              px-5
              text-sm
              font-medium
              transition-colors
              hover:bg-accent
            "
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
