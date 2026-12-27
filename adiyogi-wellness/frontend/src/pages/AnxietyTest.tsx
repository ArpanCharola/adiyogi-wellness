import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import PageShell from '@/components/PageShell';
import QuizFrame, { ChoiceList } from '@/components/QuizFrame';

interface Question {
  id: string;
  text: string;
}

const anxietyQuestions: Question[] = [
  { id: 'q1', text: 'Feeling nervous, anxious, or on edge' },
  { id: 'q2', text: 'Not being able to stop or control worrying' },
  { id: 'q3', text: 'Worrying too much about different things' },
  { id: 'q4', text: 'Feeling afraid as if something awful might happen' },
  { id: 'q5', text: 'Having thoughts that you are unsafe or that something bad is going to happen' },
  { id: 'q6', text: 'Trouble relaxing' },
  { id: 'q7', text: 'Being so restless that it is hard to sit still' },
  { id: 'q8', text: 'Experiencing physical tension (e.g., muscle tightness, trembling, stomach upset)' },
  { id: 'q9', text: 'Becoming easily annoyed or irritable' },
  { id: 'q10', text: 'How difficult have these problems made it for you to do your work, take care of things at home, or get along with other people?' },
  { id: 'q11', text: 'Avoiding situations, people, or activities because they make you feel anxious' },
  { id: 'q12', text: 'Overall, in the past 4 weeks, how would you rate your level of distress?' },
];

const optionsGAD7 = [
  { value: '0', label: 'Not at all (0)' },
  { value: '1', label: 'Several days (1)' },
  { value: '2', label: 'More than half the days (2)' },
  { value: '3', label: 'Nearly every day (3)' },
];

const optionsExtended = [
  { value: '0', label: 'Not at all (0)' },
  { value: '1', label: 'Very rarely (1)' },
  { value: '2', label: 'Sometimes (2)' },
  { value: '3', label: 'Often (3)' },
  { value: '4', label: 'Almost always (4)' },
];

const optionsImpact = [
  { value: '0', label: 'Not difficult at all (0)' },
  { value: '1', label: 'Somewhat difficult (1)' },
  { value: '2', label: 'Very difficult (2)' },
  { value: '3', label: 'Extremely difficult (3)' },
];

const optionsDistress = [
  { value: '0', label: 'None (0)' },
  { value: '1', label: 'Mild (1)' },
  { value: '2', label: 'Moderate (2)' },
  { value: '3', label: 'Severe (3)' },
  { value: '4', label: 'Very Severe (4)' },
];

const AnxietyTest = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const totalSteps = anxietyQuestions.length;

  const getOptionsForQuestion = (questionId: string) => {
    if (['q5', 'q8', 'q11'].includes(questionId)) return optionsExtended;
    if (questionId === 'q10') return optionsImpact;
    if (questionId === 'q12') return optionsDistress;
    return optionsGAD7;
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const canProceed = answers[anxietyQuestions[currentStep].id] !== undefined;

  const handleNext = () => {
    if (currentStep === totalSteps - 1) {
      setShowResults(true);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep === 0) {
      navigate('/');
    } else {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const generateReport = () => {
    const gad7Items = ['q1', 'q2', 'q3', 'q4', 'q6', 'q7', 'q9'];
    const gad7Score = gad7Items.reduce((acc, id) => {
      const score = answers[id] ? parseInt(answers[id]!) : 0;
      return acc + score;
    }, 0);

    const cognitiveAnxiety = [parseInt(answers.q2 || '0'), parseInt(answers.q3 || '0')].reduce((a, b) => a + b, 0);
    const physicalTension = [parseInt(answers.q6 || '0'), parseInt(answers.q7 || '0'), parseInt(answers.q8 || '0'), parseInt(answers.q9 || '0')].reduce((a, b) => a + b, 0);
    const perceivedThreat = [parseInt(answers.q1 || '0'), parseInt(answers.q4 || '0'), parseInt(answers.q5 || '0')].reduce((a, b) => a + b, 0);

    let severityLevel = 'Minimal (0-4)';
    if (gad7Score >= 5 && gad7Score <= 9) severityLevel = 'Mild (5-9)';
    else if (gad7Score >= 10 && gad7Score <= 14) severityLevel = 'Moderate (10-14)';
    else if (gad7Score >= 15) severityLevel = 'Severe (15+)';

    return { gad7Score, severityLevel, cognitiveAnxiety, physicalTension, perceivedThreat };
  };

  const report = showResults ? generateReport() : null;
  const question = anxietyQuestions[currentStep];

  if (report) {
    const parts = [
      ['Cognitive anxiety (worry loop)', report.cognitiveAnxiety],
      ["Physical tension (body's alarm)", report.physicalTension],
      ['Perceived threat (feeling unsafe)', report.perceivedThreat],
    ];
    return (
      <PageShell>
        <div className="wrap max-w-3xl space-y-6 py-10">
          <h1 className="page-title">Your anxiety report</h1>
          <div className="rounded-lg border bg-card p-5 sm:p-8">
            <p className="text-muted-foreground">GAD-7 score</p>
            <p className="text-4xl font-bold text-primary">{report.gad7Score}</p>
            <p className="font-bold">{report.severityLevel}</p>
            <dl className="mt-6 divide-y border-t">
              {parts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt>{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="border-l-4 border-marigold pl-3 text-muted-foreground">
            This is not a medical diagnosis. If your score is 8+, consider professional help. Explore our resources for
            anxiety management.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate('/')} variant="outline">Back to home</Button>
            <Button onClick={() => { setShowResults(false); setCurrentStep(0); setAnswers({}); }}>Retake test</Button>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <QuizFrame
        name="Anxiety test"
        step={currentStep}
        total={totalSteps}
        title={question.text}
        backLabel={currentStep === 0 ? 'Back to home' : 'Previous'}
        onBack={handleBack}
        onNext={handleNext}
        canNext={canProceed}
        nextLabel={currentStep === totalSteps - 1 ? 'View results' : 'Next'}
      >
        <ChoiceList
          key={question.id}
          name={question.id}
          options={getOptionsForQuestion(question.id)}
          isChecked={(v) => answers[question.id] === v}
          onPick={(v) => handleAnswerChange(question.id, v)}
        />
      </QuizFrame>
    </PageShell>
  );
};

export default AnxietyTest;
