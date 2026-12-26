interface PageHeaderProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <header className="mb-10 sm:mb-14">
      <h1 className="display text-5xl text-accent sm:text-7xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-mist sm:text-xl">{description}</p>
      {children}
    </header>
  );
}
