import { useEffect, useState } from "react";
import { Download, Search } from "lucide-react";
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { API_BASE_URL, API_ORIGIN } from "@/lib/api";

interface Ebook {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  cover_image: string;
  tags: string[];
  featured: boolean;
}

const Worksheets = () => {
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Ebook | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadError, setDownloadError] = useState("");

  const fetchEbooks = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${API_BASE_URL}/worksheets/ebooks/?limit=100`);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      setEbooks(await res.json());
    } catch (err) {
      console.error(err);
      setError("The library could not be loaded right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEbooks();
  }, []);

  const download = async (slug: string) => {
    setDownloadError("");
    try {
      const res = await fetch(`${API_BASE_URL}/worksheets/ebooks/${slug}/download/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${localStorage.getItem("token") ?? ""}`,
        },
      });
      const data = await res.json();
      if (!res.ok || !data.download_url) throw new Error(`API error: ${res.status}`);
      window.open(`${API_ORIGIN}${data.download_url}`, "_blank");
    } catch (err) {
      console.error(err);
      setDownloadError("The download did not work. Please try again later.");
    }
  };

  const q = query.trim().toLowerCase();
  const shown = ebooks.filter((e) => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q));

  return (
    <PageShell>
      <div className="wrap space-y-8 py-10">
        <header className="max-w-2xl space-y-3">
          <h1 className="page-title">Worksheets and e-books</h1>
          <p className="text-muted-foreground">Therapy guides you can search, preview and download.</p>
        </header>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input type="search" aria-label="Search worksheets" placeholder="Search worksheets" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
        </div>

        {downloadError && !selected && <p role="alert" className="text-destructive">{downloadError}</p>}
        {loading && <p role="status" className="text-muted-foreground">Loading worksheets…</p>}
        {error && (
          <div role="alert" className="space-y-3 rounded-lg border bg-card p-6">
            <p>{error}</p>
            <Button onClick={fetchEbooks}>Try again</Button>
          </div>
        )}
        {!loading && !error && shown.length === 0 && (
          <p className="text-muted-foreground">{query ? `No results for "${query}".` : "No worksheets yet."}</p>
        )}

        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((ebook) => (
            <li key={ebook.id} className="flex flex-col gap-3">
              <button type="button" onClick={() => setSelected(ebook)} className="group flex-1 space-y-2 text-left">
                <img src={ebook.cover_image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-lg bg-muted object-cover" />
                <span className="block text-sm text-muted-foreground">{ebook.category}</span>
                <span className="block text-lg font-bold leading-snug group-hover:text-primary group-hover:underline">{ebook.title}</span>
                <span className="line-clamp-3 text-sm text-muted-foreground">{ebook.description}</span>
              </button>
              <Button variant="outline" size="sm" className="self-start" onClick={() => download(ebook.slug)}>
                <Download /> Download
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl leading-snug">{selected.title}</DialogTitle>
                <DialogDescription>{selected.category}</DialogDescription>
              </DialogHeader>
              <img src={selected.cover_image} alt="" className="max-h-64 w-full rounded-lg bg-muted object-contain" />
              <p className="leading-relaxed">{selected.description}</p>
              {selected.tags?.length > 0 && <p className="text-sm text-muted-foreground">{selected.tags.join(", ")}</p>}
              {downloadError && <p role="alert" className="text-destructive">{downloadError}</p>}
              <Button onClick={() => download(selected.slug)}><Download /> Download PDF</Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </PageShell>
  );
};

export default Worksheets;
