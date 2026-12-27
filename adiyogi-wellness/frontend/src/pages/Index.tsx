import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";

const offers = [
  { to: "/chat", title: "Talk it through", text: "Write what is on your mind and get a reply from an AI that answers in the manner of a supportive therapist." },
  { to: "/assessment", title: "Wellness assessment", text: "Pick what you are facing, answer 15 questions, and download your results as a PDF." },
  { to: "/anxiety-test", title: "Anxiety test", text: "12 questions, including the seven that make up the GAD-7 score." },
  { to: "/issues", title: "Understand an issue", text: "Plain-language articles on anxiety, low mood, anger, stress, trauma and sleep." },
  { to: "/treatments", title: "Explore treatments", text: "What CBT, DBT, mindfulness, art therapy and other approaches involve." },
  { to: "/worksheets", title: "Worksheets", text: "A library of therapy e-books and guides you can search." },
];

const Index = () => (
  <PageShell>
    <section className="wrap grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr,1fr]">
      <div className="space-y-6">
        <h1 className="text-4xl font-semibold leading-[1.15] sm:text-5xl">A quiet place to check in with yourself</h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          Talk to an AI companion, take a self-check, or read about what you are feeling. No appointments, and no
          pressure to have the right words.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/assessment">
              Take the free assessment <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/chat">Start a chat</Link>
          </Button>
        </div>
        <p className="border-l-4 border-marigold pl-3 text-sm text-muted-foreground">
          This is not medical advice and no counselors are involved. In an emergency, contact your local emergency
          services.
        </p>
      </div>
      <img
        src="/assets/images/FeBg.jpg"
        alt="Adiyogi seated in meditation under a night sky"
        className="aspect-[4/3] w-full rounded-t-[10rem] rounded-b-lg object-cover"
      />
    </section>

    <section className="border-t bg-card">
      <div className="wrap py-14">
        <h2 className="mb-8 text-2xl font-semibold sm:text-3xl">What you can do here</h2>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {offers.map((o) => (
            <li key={o.to} className="border-t">
              <Link to={o.to} className="group flex items-start justify-between gap-4 py-5">
                <span>
                  <span className="block text-lg font-bold group-hover:text-primary">{o.title}</span>
                  <span className="mt-1 block text-muted-foreground">{o.text}</span>
                </span>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </PageShell>
);

export default Index;
