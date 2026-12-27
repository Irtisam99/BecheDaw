import Logo from "@/components/layout/Logo";
import ThemeToggle from "@/components/layout/ThemeToggle";

type AuthShellProps = {
  title: string;
  description: string;
  panel: React.ReactNode; // the picture side
  children: React.ReactNode; // the form side
};

// The two-column frame shared by Login and Register
export default function AuthShell({
  title,
  description,
  panel,
  children,
}: AuthShellProps) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Left: only on large screens. It stays in place while the form scrolls. */}
      <div className="sticky top-0 hidden h-dvh p-3 lg:block">
        <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-2xl bg-brand p-10 text-brand-foreground">
          {panel}
        </div>
      </div>

      {/* Right: logo, title and form */}
      <div className="flex flex-col px-4 py-4 sm:px-8">
        <div className="flex items-center justify-between">
          <div className="text-primary">
            <Logo />
          </div>
          <ThemeToggle />
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 mb-7 text-muted-foreground">{description}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
