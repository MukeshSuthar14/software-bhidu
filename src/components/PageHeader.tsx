interface PageHeaderProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

/** Page title on a ride card, with open city around it. The map itself is in the root layout. */
export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <header className="mx-auto flex min-h-72 w-full max-w-6xl items-end px-4 pt-20 pb-8 sm:min-h-88 sm:px-6">
      <div className="ride-in w-full max-w-xl rounded-[28px] bg-panel p-6 shadow-ride sm:p-8">
        <h1 className="display text-4xl sm:text-[3.25rem]">{title}</h1>
        <p className="mt-3 text-lg leading-snug text-mist">{description}</p>
        {children}
      </div>
    </header>
  );
}
