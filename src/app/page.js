import { Badge } from "@/components/ui/badge";
import { APP_NAME } from "@/lib/constants";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-6 text-center text-slate-900">
      <Badge>MVP</Badge>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {APP_NAME}
      </h1>
      <p className="max-w-md text-base text-slate-600">
        Fondasi aplikasi Next.js sudah berjalan. Dasbor admin dan bisnis akan
        dibangun pada tahap berikutnya.
      </p>
    </main>
  );
}
