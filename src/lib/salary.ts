export type Regime = "new" | "old";

export type SalaryInput = {
  ctc: number;
  basicPercent: number;
  hraPercent: number;
  metro: boolean;
  pfCap: boolean;
  professionalTax: number;
  regime: Regime;
  rent: number;
  section80c: number;
  section80d: number;
  workHours: number;
  targetIncome: number;
  annualExpenses: number;
  billableWeeks: number;
  billableHours: number;
};

export const defaultSalaryInput: SalaryInput = {
  ctc: 1800000,
  basicPercent: 40,
  hraPercent: 50,
  metro: true,
  pfCap: false,
  professionalTax: 2400,
  regime: "new",
  rent: 0,
  section80c: 150000,
  section80d: 25000,
  workHours: 40,
  targetIncome: 2400000,
  annualExpenses: 120000,
  billableWeeks: 46,
  billableHours: 25,
};

export const professionalTaxPresets = [
  { id: "0", label: "None", annual: 0 },
  { id: "2400", label: "₹2,400 / year", annual: 2400 },
  { id: "2500", label: "₹2,500 / year", annual: 2500 },
];

type Slab = { upto: number; rate: number };

const newSlabs: Slab[] = [
  { upto: 400000, rate: 0 },
  { upto: 800000, rate: 0.05 },
  { upto: 1200000, rate: 0.1 },
  { upto: 1600000, rate: 0.15 },
  { upto: 2000000, rate: 0.2 },
  { upto: 2400000, rate: 0.25 },
  { upto: Number.POSITIVE_INFINITY, rate: 0.3 },
];

const oldSlabs: Slab[] = [
  { upto: 250000, rate: 0 },
  { upto: 500000, rate: 0.05 },
  { upto: 1000000, rate: 0.2 },
  { upto: Number.POSITIVE_INFINITY, rate: 0.3 },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

const taxFromSlabs = (income: number, slabs: Slab[]) => {
  let tax = 0;
  let lower = 0;
  for (const slab of slabs) {
    if (income <= lower) break;
    const upper = Math.min(income, slab.upto);
    tax += (upper - lower) * slab.rate;
    lower = slab.upto;
  }
  return tax;
};

const surchargeRate = (taxable: number, regime: Regime) => {
  if (taxable <= 5000000) return 0;
  if (taxable <= 10000000) return 0.1;
  if (taxable <= 20000000) return 0.15;
  if (regime === "new" || taxable <= 50000000) return 0.25;
  return 0.37;
};

export type SalaryEstimate = {
  valid: boolean;
  message: string;
  basic: number;
  hra: number;
  special: number;
  employerPf: number;
  employeePf: number;
  gross: number;
  standardDeduction: number;
  professionalTax: number;
  section80c: number;
  section80d: number;
  hraExemption: number;
  taxable: number;
  slabTax: number;
  relief: number;
  taxAfterRelief: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  annualInHand: number;
  monthlyInHand: number;
  monthlyGross: number;
  monthlyPf: number;
  monthlyPt: number;
  monthlyTax: number;
  hourlyFromTakeHome: number;
  effectiveRate: number;
};

const blankEstimate = (partial: Partial<SalaryEstimate>, message: string): SalaryEstimate => ({
  valid: false,
  message,
  basic: 0,
  hra: 0,
  special: 0,
  employerPf: 0,
  employeePf: 0,
  gross: 0,
  standardDeduction: 0,
  professionalTax: 0,
  section80c: 0,
  section80d: 0,
  hraExemption: 0,
  taxable: 0,
  slabTax: 0,
  relief: 0,
  taxAfterRelief: 0,
  surcharge: 0,
  cess: 0,
  totalTax: 0,
  annualInHand: 0,
  monthlyInHand: 0,
  monthlyGross: 0,
  monthlyPf: 0,
  monthlyPt: 0,
  monthlyTax: 0,
  hourlyFromTakeHome: 0,
  effectiveRate: 0,
  ...partial,
});

export const estimateCtc = (input: SalaryInput): SalaryEstimate => {
  const ctc = Math.max(0, input.ctc);
  const basicPercent = clamp(input.basicPercent, 0, 100);
  const hraPercent = clamp(input.hraPercent, 0, 100);
  const basic = ctc * (basicPercent / 100);
  const pfBase = input.pfCap ? Math.min(basic, 15000 * 12) : basic;
  const employerPf = pfBase * 0.12;
  const employeePf = pfBase * 0.12;
  const hra = basic * (hraPercent / 100);
  const special = ctc - basic - hra - employerPf;

  if (special < -1) {
    return blankEstimate(
      { basic, hra, special, employerPf, employeePf },
      "Basic, HRA, and employer PF add up to more than the CTC. Lower one of the percentages.",
    );
  }

  const gross = basic + hra + special;
  const professionalTax = Math.max(0, input.professionalTax);
  const standardDeduction = input.regime === "new" ? 75000 : 50000;
  let hraExemption = 0;
  let section80c = 0;
  let section80d = 0;

  if (input.regime === "old") {
    const rent = Math.max(0, input.rent);
    const rentMinusBasic = Math.max(0, rent - basic * 0.1);
    const metroCap = basic * (input.metro ? 0.5 : 0.4);
    hraExemption = Math.min(hra, rentMinusBasic, metroCap);
    section80c = clamp(input.section80c, 0, 150000);
    section80d = clamp(input.section80d, 0, 100000);
  }

  const taxable = Math.max(0, gross - standardDeduction - professionalTax - hraExemption - section80c - section80d);
  const slabTax = taxFromSlabs(taxable, input.regime === "new" ? newSlabs : oldSlabs);
  const threshold = input.regime === "new" ? 1200000 : 500000;
  let taxAfterRelief = slabTax;
  if (taxable <= threshold) taxAfterRelief = 0;
  else taxAfterRelief = Math.min(slabTax, taxable - threshold);
  const relief = slabTax - taxAfterRelief;
  const surcharge = taxAfterRelief * surchargeRate(taxable, input.regime);
  const cess = (taxAfterRelief + surcharge) * 0.04;
  const totalTax = taxAfterRelief + surcharge + cess;
  const annualInHand = gross - employeePf - professionalTax - totalTax;
  const workHours = Math.max(1, input.workHours);

  return {
    valid: true,
    message: "",
    basic,
    hra,
    special,
    employerPf,
    employeePf,
    gross,
    standardDeduction,
    professionalTax,
    section80c,
    section80d,
    hraExemption,
    taxable,
    slabTax,
    relief,
    taxAfterRelief,
    surcharge,
    cess,
    totalTax,
    annualInHand,
    monthlyInHand: annualInHand / 12,
    monthlyGross: gross / 12,
    monthlyPf: employeePf / 12,
    monthlyPt: professionalTax / 12,
    monthlyTax: totalTax / 12,
    hourlyFromTakeHome: annualInHand / 12 / ((workHours * 52) / 12),
    effectiveRate: ctc > 0 ? totalTax / ctc : 0,
  };
};

export const estimateHourly = (input: SalaryInput) => {
  const weeks = Math.max(0, input.billableWeeks);
  const hours = Math.max(0, input.billableHours);
  const billable = weeks * hours;
  const income = Math.max(0, input.targetIncome);
  const expenses = Math.max(0, input.annualExpenses);
  const target = income + expenses;
  const rate = billable > 0 ? target / billable : 0;
  return { billable, income, expenses, target, rate };
};
