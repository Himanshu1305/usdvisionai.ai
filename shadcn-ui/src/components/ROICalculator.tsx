import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Calculator, TrendingUp, Clock, DollarSign, Users, Zap } from 'lucide-react';
import FadeInSection from './FadeInSection';

export default function ROICalculator() {
  const [employees, setEmployees] = useState(10);
  const [avgHourlyRate, setAvgHourlyRate] = useState(25);
  const [hoursOnRepetitive, setHoursOnRepetitive] = useState(15);
  const [supportTickets, setSupportTickets] = useState(100);

  // Calculations
  const weeklyLaborCost = employees * avgHourlyRate * hoursOnRepetitive;
  const annualLaborCost = weeklyLaborCost * 52;
  
  // Automation savings (conservative 60% reduction)
  const automationSavings = annualLaborCost * 0.6;
  const timeSavedPerWeek = employees * hoursOnRepetitive * 0.6;
  const timeSavedPerYear = timeSavedPerWeek * 52;
  
  // Support cost savings (assuming $5 per ticket, 70% can be automated)
  const supportCostPerYear = supportTickets * 52 * 5;
  const supportSavings = supportCostPerYear * 0.7;
  
  // Total savings
  const totalAnnualSavings = automationSavings + supportSavings;
  const monthlyROI = totalAnnualSavings / 12;

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#c9a961]/5 via-purple-500/5 to-transparent">
      <div className="container mx-auto max-w-6xl">
        <FadeInSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#c9a961]/10 border border-[#c9a961]/30 px-4 py-2 rounded-full mb-6">
              <Calculator className="w-4 h-4 text-[#c9a961]" />
              <span className="text-sm text-[#c9a961] font-semibold">Interactive ROI Calculator</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-[#c9a961]">
              Calculate Your Potential Savings
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              See how much time and money AI automation could save your business
            </p>
          </div>
        </FadeInSection>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <FadeInSection delay={200}>
            <Card className="luxury-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-[#c9a961] font-serif">
                  Your Business Details
                </h3>

                <div className="space-y-6">
                  <div>
                    <Label className="text-gray-300 mb-2 block">
                      Number of Employees: <span className="text-[#c9a961] font-bold">{employees}</span>
                    </Label>
                    <Slider
                      value={[employees]}
                      onValueChange={(value) => setEmployees(value[0])}
                      min={1}
                      max={100}
                      step={1}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="hourlyRate" className="text-gray-300 mb-2 block">
                      Average Hourly Rate ($)
                    </Label>
                    <Input
                      id="hourlyRate"
                      type="number"
                      value={avgHourlyRate}
                      onChange={(e) => setAvgHourlyRate(Number(e.target.value))}
                      className="bg-black/50 border-[#c9a961]/30 text-white"
                    />
                  </div>

                  <div>
                    <Label className="text-gray-300 mb-2 block">
                      Hours/Week on Repetitive Tasks: <span className="text-[#c9a961] font-bold">{hoursOnRepetitive}</span>
                    </Label>
                    <Slider
                      value={[hoursOnRepetitive]}
                      onValueChange={(value) => setHoursOnRepetitive(value[0])}
                      min={1}
                      max={40}
                      step={1}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label className="text-gray-300 mb-2 block">
                      Support Tickets/Week: <span className="text-[#c9a961] font-bold">{supportTickets}</span>
                    </Label>
                    <Slider
                      value={[supportTickets]}
                      onValueChange={(value) => setSupportTickets(value[0])}
                      min={0}
                      max={1000}
                      step={10}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div className="mt-8 p-4 bg-[#c9a961]/10 border border-[#c9a961]/30 rounded-lg">
                  <p className="text-sm text-gray-400">
                    <strong className="text-[#c9a961]">Note:</strong> Calculations assume 60% reduction in repetitive task time and 70% automation of support tickets—conservative industry averages.
                  </p>
                </div>
              </CardContent>
            </Card>
          </FadeInSection>

          {/* Results Section */}
          <FadeInSection delay={400}>
            <Card className="luxury-card border-[#c9a961]/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-[#c9a961] font-serif">
                  Your Potential Savings
                </h3>

                <div className="space-y-6">
                  <div className="p-6 bg-gradient-to-br from-[#c9a961]/20 to-purple-500/20 rounded-xl border border-[#c9a961]/30">
                    <div className="flex items-center gap-3 mb-2">
                      <DollarSign className="w-6 h-6 text-[#c9a961]" />
                      <span className="text-sm text-gray-400">Annual Savings</span>
                    </div>
                    <div className="text-4xl font-bold text-[#c9a961]">
                      ${totalAnnualSavings.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400 mt-1">
                      ${monthlyROI.toLocaleString()}/month
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-black/50 border border-[#c9a961]/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-[#c9a961]" />
                        <span className="text-xs text-gray-400">Time Saved</span>
                      </div>
                      <div className="text-2xl font-bold text-white">
                        {timeSavedPerYear.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-400">hours/year</div>
                    </div>

                    <div className="p-4 bg-black/50 border border-[#c9a961]/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-[#c9a961]" />
                        <span className="text-xs text-gray-400">Labor Cost Savings</span>
                      </div>
                      <div className="text-2xl font-bold text-white">
                        ${automationSavings.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-400">annually</div>
                    </div>

                    <div className="p-4 bg-black/50 border border-[#c9a961]/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-5 h-5 text-[#c9a961]" />
                        <span className="text-xs text-gray-400">Support Savings</span>
                      </div>
                      <div className="text-2xl font-bold text-white">
                        ${supportSavings.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-400">annually</div>
                    </div>

                    <div className="p-4 bg-black/50 border border-[#c9a961]/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-5 h-5 text-[#c9a961]" />
                        <span className="text-xs text-gray-400">Weekly Time Back</span>
                      </div>
                      <div className="text-2xl font-bold text-white">
                        {timeSavedPerWeek.toFixed(0)}
                      </div>
                      <div className="text-xs text-gray-400">hours/week</div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#c9a961]/20">
                    <h4 className="text-lg font-semibold text-[#c9a961] mb-3">What You Could Do With This:</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full"></span>
                        Reinvest ${(totalAnnualSavings * 0.5).toLocaleString()} in growth initiatives
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full"></span>
                        Free up {(timeSavedPerYear / 2080).toFixed(1)} full-time employees' worth of work
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full"></span>
                        Improve response times from hours to seconds
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#c9a961] rounded-full"></span>
                        Scale operations without hiring more staff
                      </li>
                    </ul>
                  </div>

                  <Button className="w-full btn-premium text-lg py-6 rounded-full">
                    Get Your Custom AI Strategy
                  </Button>
                </div>
              </CardContent>
            </Card>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}