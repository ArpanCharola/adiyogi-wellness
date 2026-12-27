import { Link } from "react-router-dom";
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";

const About = () => (
  <PageShell>
    <div className="wrap max-w-3xl space-y-8 py-12">
      <h1 className="page-title">About Adiyogi Wellness</h1>
      <p className="text-lg leading-relaxed">
        Adiyogi Wellness brings a few simple tools for mental wellbeing into one place: an AI chat, two
        self-check questionnaires, short articles and a worksheet library.
      </p>
      <p className="leading-relaxed text-muted-foreground">
        It started as a college project by Arpan Charola. The aim is to make a first step easier, for the moments
        when booking an appointment feels like too much. It does not replace one.
      </p>
      <section className="space-y-2 border-l-4 border-marigold pl-4">
        <h2 className="text-xl font-semibold">What it is not</h2>
        <p className="text-muted-foreground">
          It does not diagnose, and it cannot handle a crisis. If you might hurt yourself or someone else, contact
          your local emergency services or a trusted person now.
        </p>
      </section>
      <Button asChild>
        <Link to="/assessment">Take the free assessment</Link>
      </Button>
    </div>
  </PageShell>
);

export default About;
