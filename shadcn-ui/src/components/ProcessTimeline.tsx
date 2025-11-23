import { CheckCircle2 } from 'lucide-react';

interface Step {
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  steps: Step[];
}

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="relative">
      {steps.map((step, index) => (
        <div key={index} className="flex gap-6 mb-12 last:mb-0">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
              {index + 1}
            </div>
            {index < steps.length - 1 && (
              <div className="w-0.5 h-full bg-gradient-to-b from-blue-600 to-purple-600 mt-2" />
            )}
          </div>
          <div className="flex-1 pb-8">
            <h3 className="text-xl font-semibold mb-2 flex items-center">
              {step.title}
              <CheckCircle2 className="ml-2 w-5 h-5 text-green-500" />
            </h3>
            <p className="text-gray-600">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}