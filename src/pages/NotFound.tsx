import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <main className="flex-grow flex items-center justify-center py-3xl px-lg">
      <div className="text-center flex flex-col items-center gap-md">
        <span className="material-symbols-outlined text-[64px] text-primary mb-sm" style={{ fontVariationSettings: "'FILL' 0" }}>search_off</span>
        <h1 className="text-4xl md:text-5xl font-bold text-on-surface tracking-tight">404 - Page Not Found</h1>
        <p className="text-xl text-secondary max-w-md mt-sm mb-lg">
          We couldn't find the page you were looking for. It might have been moved or doesn't exist.
        </p>
        <Button to="/" variant="primary" size="lg">
          Return Home
        </Button>
      </div>
    </main>
  );
}
