import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export const ChoiceList = ({ name, options, multiple, isChecked, onPick }: {
  name: string;
  options: { value: string; label: string }[];
  multiple?: boolean;
  isChecked: (value: string) => boolean;
  onPick: (value: string) => void;
}) => (
  <div className={multiple ? "grid gap-3 sm:grid-cols-2" : "grid gap-3"}>
    {options.map((o) => (
      <label
        key={o.value}
        className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 focus-within:ring-2 focus-within:ring-ring ${
          isChecked(o.value) ? "border-primary bg-secondary" : "hover:border-primary"
        }`}
      >
        <input
          type={multiple ? "checkbox" : "radio"}
          name={name}
          value={o.value}
          checked={isChecked(o.value)}
          onChange={() => onPick(o.value)}
          className="h-5 w-5 shrink-0 accent-[hsl(var(--primary))]"
        />
        <span>{o.label}</span>
      </label>
    ))}
  </div>
);

const QuizFrame = ({ name, step, total, title, hint, children, backLabel, onBack, onNext, canNext, nextLabel }: {
  name: string;
  step: number;
  total: number;
  title: string;
  hint?: string;
  children: React.ReactNode;
  backLabel: string;
  onBack: () => void;
  onNext: () => void;
  canNext: boolean;
  nextLabel: string;
}) => (
  <div className="wrap max-w-2xl space-y-6 py-10">
    <div className="space-y-2">
      <h1 className="text-lg font-semibold">{name}</h1>
      <p className="text-sm text-muted-foreground">Step {step + 1} of {total}</p>
      <Progress value={((step + 1) / total) * 100} className="h-2" aria-label="Progress" />
    </div>
    <fieldset className="space-y-4">
      <legend className="mb-4">
        <span className="block text-2xl font-semibold leading-snug" style={{ fontFamily: "Literata, Georgia, serif" }}>{title}</span>
        {hint && <span className="mt-1 block text-muted-foreground">{hint}</span>}
      </legend>
      {children}
    </fieldset>
    <div className="flex justify-between gap-3">
      <Button variant="outline" onClick={onBack}><ArrowLeft /> {backLabel}</Button>
      <Button onClick={onNext} disabled={!canNext}>{nextLabel} <ArrowRight /></Button>
    </div>
  </div>
);

export default QuizFrame;
