import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Metric {
  value: string;
  label: string;
}

interface CaseStudyCardProps {
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  metrics: Metric[];
  image?: string;
}

export default function CaseStudyCard({ company, industry, challenge, solution, metrics, image }: CaseStudyCardProps) {
  return (
    <Card className="hover:shadow-xl transition-all duration-300 h-full">
      {image && (
        <div className="h-48 overflow-hidden">
          <img src={image} alt={company} className="w-full h-full object-cover" />
        </div>
      )}
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-xl">{company}</CardTitle>
          <Badge variant="secondary">{industry}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-sm text-gray-500 mb-1">Challenge</h4>
          <p className="text-sm text-gray-700">{challenge}</p>
        </div>
        <div>
          <h4 className="font-semibold text-sm text-gray-500 mb-1">Solution</h4>
          <p className="text-sm text-gray-700">{solution}</p>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold text-blue-600">{metric.value}</div>
              <div className="text-xs text-gray-600">{metric.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}