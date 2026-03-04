export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <span className="font-[family-name:var(--font-playfair)] text-2xl font-black">
            Géo<span className="text-red-700">Politica</span>
          </span>
        </div>
        {children}
      </div>
    </main>
  );
}
