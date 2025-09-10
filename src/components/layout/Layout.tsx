import { Header } from "./Header";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50" data-testid="dashboard">
      <Header />
      <main className="container mx-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 min-h-[calc(100vh-8rem)]">
          {children}
        </div>
      </main>
    </div>
  );
}
