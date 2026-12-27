import Navbar from "@/components/Navbar";

const AuthShell = ({ title, intro, image, children }: {
  title: string;
  intro: string;
  image: string;
  children: React.ReactNode;
}) => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="grid flex-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-2">
            <h1 className="page-title">{title}</h1>
            <p className="text-muted-foreground">{intro}</p>
          </div>
          {children}
        </div>
      </div>
      <div className="relative hidden lg:block">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </main>
  </div>
);

export default AuthShell;
