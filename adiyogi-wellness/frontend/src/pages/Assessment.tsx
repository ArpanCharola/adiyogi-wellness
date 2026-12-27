import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageShell from "@/components/PageShell";
import QuizFrame, { ChoiceList } from "@/components/QuizFrame";
import AssessmentResults from "@/components/AssessmentResults";

interface Question {
  id: string;
  text: string;
}

const mentalHealthIssues = [
  "Anger Management",
  "Depression",
  "Anxiety",
  "Overeating/Binge Eating",
  "Substance Use",
  "Sleep Disorders",
  "Suicidal Thoughts",
  "Trauma/PTSD",
  "Fear/Phobias",
  "Loss of Interest"
];

const questions: Question[] = [
  { id: "q1", text: "Over the past two weeks, how often have you felt unusually angry or irritable?" },
  { id: "q2", text: "How often have you felt deep sadness or grief that's hard to control?" },
  { id: "q3", text: "How often have you worried excessively or felt anxious about small things?" },
  { id: "q4", text: "Have you felt urges to overeat or eat when not hungry?" },
  { id: "q5", text: "How often have you used substances (alcohol, tobacco, drugs) to cope with stress?" },
  { id: "q6", text: "How often have you faced trouble sleeping (insomnia, waking early, restless sleep)?" },
  { id: "q7", text: "Over the past month, did you feel life is meaningless or hopeless?" },
  { id: "q8", text: "How often have you felt stuck reliving traumatic or painful memories?" },
  { id: "q9", text: "How frequently do you feel afraid or fearful, even when you're safe?" },
  { id: "q10", text: "Have you lost interest in things you once enjoyed?" },
  { id: "q11", text: "Do you feel you are eating significantly more or less than usual?" },
  { id: "q12", text: "How often do you avoid social situations because of anxiety or sadness?" },
  { id: "q13", text: "Have you felt guilt or shame that's hard to shake off recently?" },
  { id: "q14", text: "Do you have trouble controlling anger or outbursts?" },
  { id: "q15", text: "How often have you felt physically tense, restless, or on edge?" }
];

const options = [
  { value: "0", label: "Never" },
  { value: "1", label: "Rarely" },
  { value: "2", label: "Sometimes" },
  { value: "3", label: "Often" },
  { value: "4", label: "Almost always" }
];

const Assessment = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const totalSteps = questions.length + 1; // +1 for issues selection

  const handleIssueToggle = (issue: string) => {
    setSelectedIssues(prev =>
      prev.includes(issue) ? prev.filter(i => i !== issue) : [...prev, issue]
    );
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const canProceed = () => {
    if (currentStep === 0) return selectedIssues.length > 0;
    return answers[questions[currentStep - 1].id] !== undefined;
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else {
      navigate("/");
    }
  };

  if (showResults) {
    return <AssessmentResults answers={answers} selectedIssues={selectedIssues} />;
  }

  const question = currentStep > 0 ? questions[currentStep - 1] : null;

  return (
    <PageShell>
      <QuizFrame
        name="Wellness assessment"
        step={currentStep}
        total={totalSteps}
        title={question ? question.text : "What are you experiencing?"}
        hint={question ? undefined : "Select all that apply."}
        backLabel={currentStep === 0 ? "Back to home" : "Previous"}
        onBack={handleBack}
        onNext={handleNext}
        canNext={canProceed()}
        nextLabel={currentStep === totalSteps - 1 ? "View results" : "Next"}
      >
        {question ? (
          <ChoiceList
            key={question.id}
            name={question.id}
            options={options}
            isChecked={(v) => answers[question.id] === v}
            onPick={(v) => handleAnswerChange(question.id, v)}
          />
        ) : (
          <ChoiceList
            key="issues"
            multiple
            name="issues"
            options={mentalHealthIssues.map((i) => ({ value: i, label: i }))}
            isChecked={(v) => selectedIssues.includes(v)}
            onPick={handleIssueToggle}
          />
        )}
      </QuizFrame>
    </PageShell>
  );
};

export default Assessment;
