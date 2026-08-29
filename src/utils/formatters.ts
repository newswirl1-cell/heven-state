import { Currency, AreaUnit } from '../types';

export const CURRENCY_RATES: Record<Currency, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1.0 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.78 },
  CAD: { symbol: 'CA$', rate: 1.36 },
};

export function formatPrice(amount: number, currency: Currency = 'USD', compact: boolean = false): string {
  const { symbol, rate } = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const converted = amount * rate;

  if (compact) {
    if (converted >= 1_000_000) {
      return `${symbol}${(converted / 1_000_000).toFixed(2).replace(/\.00$/, '')}M`;
    }
    if (converted >= 1_000) {
      return `${symbol}${(converted / 1_000).toFixed(0)}k`;
    }
  }

  return `${symbol}${Math.round(converted).toLocaleString('en-US')}`;
}

export function formatArea(sqft: number, unit: AreaUnit = 'sqft'): string {
  if (unit === 'sqm') {
    const sqm = Math.round(sqft * 0.092903);
    return `${sqm.toLocaleString()} sq m`;
  }
  return `${sqft.toLocaleString()} sq ft`;
}

export function calculateMonthlyMortgage(
  homePrice: number,
  downPaymentPercent: number = 20,
  interestRateAnnual: number = 6.25,
  loanTermYears: number = 30,
  annualPropertyTax: number = 0,
  monthlyHoa: number = 0,
  annualInsurance: number = 0
) {
  const downPayment = homePrice * (downPaymentPercent / 100);
  const loanAmount = homePrice - downPayment;
  const monthlyRate = interestRateAnnual / 100 / 12;
  const totalMonths = loanTermYears * 12;

  let monthlyPrincipalInterest = 0;
  if (monthlyRate > 0) {
    monthlyPrincipalInterest =
      (loanAmount *
        (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);
  } else {
    monthlyPrincipalInterest = loanAmount / totalMonths;
  }

  const monthlyTaxes = annualPropertyTax ? annualPropertyTax / 12 : (homePrice * 0.011) / 12;
  const monthlyIns = annualInsurance ? annualInsurance / 12 : (homePrice * 0.004) / 12;
  const totalMonthly = monthlyPrincipalInterest + monthlyTaxes + monthlyIns + (monthlyHoa || 0);

  return {
    downPayment,
    loanAmount,
    monthlyPrincipalInterest: Math.round(monthlyPrincipalInterest),
    monthlyTaxes: Math.round(monthlyTaxes),
    monthlyInsurance: Math.round(monthlyIns),
    monthlyHoa: Math.round(monthlyHoa || 0),
    totalMonthly: Math.round(totalMonthly),
  };
}
