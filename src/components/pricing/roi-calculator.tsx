'use client';

import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { trackROICalculatorUsed } from '@/lib/analytics';

export function ROICalculator() {
  const [currentCosts, setCurrentCosts] = useState(5000);
  const [hoursPerWeek, setHoursPerWeek] = useState(20);
  const [hourlyRate, setHourlyRate] = useState(50);
  const [numEmployees, setNumEmployees] = useState(5);
  const hasTrackedUsage = useRef(false);

  // Track calculator usage when user interacts with it (only once per session)
  useEffect(() => {
    if (!hasTrackedUsage.current) {
      // Track usage when any input changes from default
      const isUsingCalculator =
        currentCosts !== 5000 ||
        hoursPerWeek !== 20 ||
        hourlyRate !== 50 ||
        numEmployees !== 5;

      if (isUsingCalculator) {
        hasTrackedUsage.current = true;
        trackROICalculatorUsed({
          saasSpend: currentCosts * 12, // Annual spend
          manualHours: hoursPerWeek * 52, // Annual hours
          hourlyRate: hourlyRate,
        });
      }
    }
  }, [currentCosts, hoursPerWeek, hourlyRate, numEmployees]);

  // Peregrine IO costs (Professional package)
  const peregrineSetup = 15000;
  const peregrineMonthly = 1500;

  // Calculate annual labor savings
  const hourlyLaborCost = hourlyRate * hoursPerWeek * 52 * numEmployees;
  const currentAnnualCosts = currentCosts * 12;
  const peregrineAnnualCosts = peregrineMonthly * 12;

  // Total annual savings
  const annualSavings = currentAnnualCosts + hourlyLaborCost - peregrineAnnualCosts;

  // ROI calculation
  const roi = ((annualSavings - peregrineSetup) / peregrineSetup) * 100;
  const paybackMonths = peregrineSetup / (annualSavings / 12);
  const fiveYearValue = annualSavings * 5 - peregrineSetup;

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Calculate Your ROI
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how much you could save with Peregrine IO. Adjust the values below to match your
            business.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Inputs */}
          <div className="space-y-8">
            <div>
              <Label htmlFor="current-costs" className="text-base font-semibold mb-3 block">
                Current Monthly SaaS Costs
              </Label>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-primary">
                  ${currentCosts.toLocaleString()}
                </span>
                <Input
                  id="current-costs"
                  type="range"
                  min="0"
                  max="20000"
                  step="500"
                  value={currentCosts}
                  onChange={(e) => setCurrentCosts(Number(e.target.value))}
                  className="flex-grow"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Annual: ${(currentCosts * 12).toLocaleString()}
              </p>
            </div>

            <div>
              <Label htmlFor="hours-week" className="text-base font-semibold mb-3 block">
                Manual Work Hours Per Week
              </Label>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-primary">{hoursPerWeek}</span>
                <Input
                  id="hours-week"
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="flex-grow"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Annual hours: {(hoursPerWeek * 52).toLocaleString()}
              </p>
            </div>

            <div>
              <Label htmlFor="hourly-rate" className="text-base font-semibold mb-3 block">
                Average Hourly Rate
              </Label>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-primary">
                  ${hourlyRate.toLocaleString()}
                </span>
                <Input
                  id="hourly-rate"
                  type="range"
                  min="0"
                  max="200"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="flex-grow"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="employees" className="text-base font-semibold mb-3 block">
                Number of Employees
              </Label>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-primary">{numEmployees}</span>
                <Input
                  id="employees"
                  type="range"
                  min="1"
                  max="50"
                  step="1"
                  value={numEmployees}
                  onChange={(e) => setNumEmployees(Number(e.target.value))}
                  className="flex-grow"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            <Card className="p-8 border-primary/20 bg-primary/5">
              <div className="space-y-6">
                {/* Annual Savings */}
                <div className="border-b border-primary/20 pb-6">
                  <p className="text-sm text-muted-foreground mb-2">Annual Savings</p>
                  <p className="text-4xl font-bold text-primary">
                    ${annualSavings.toLocaleString(undefined, {
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>

                {/* ROI */}
                <div className="border-b border-primary/20 pb-6">
                  <p className="text-sm text-muted-foreground mb-2">Year 1 ROI</p>
                  <p className="text-4xl font-bold text-primary">
                    {roi.toLocaleString(undefined, { maximumFractionDigits: 0 })}%
                  </p>
                </div>

                {/* Payback Period */}
                <div className="border-b border-primary/20 pb-6">
                  <p className="text-sm text-muted-foreground mb-2">Payback Period</p>
                  <p className="text-4xl font-bold text-primary">
                    {paybackMonths.toLocaleString(undefined, {
                      maximumFractionDigits: 1,
                    })}{' '}
                    <span className="text-lg">months</span>
                  </p>
                </div>

                {/* 5-Year Value */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">5-Year Value</p>
                  <p className="text-4xl font-bold text-primary">
                    ${fiveYearValue.toLocaleString(undefined, {
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
              </div>
            </Card>

            {/* Insight */}
            <Card className="p-6 bg-muted border-border/50">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Based on your inputs, Peregrine IO could save your business{' '}
                <span className="font-semibold text-foreground">
                  ${annualSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>{' '}
                annually. That's the equivalent of{' '}
                <span className="font-semibold text-foreground">
                  {(annualSavings / hourlyRate / 52).toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </span>{' '}
                hours of manual work per year.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
