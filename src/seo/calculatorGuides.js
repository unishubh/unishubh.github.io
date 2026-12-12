export const CALCULATOR_GUIDES = {
  stepup: {
    heading: 'Step-Up Mutual Fund SIP Formula & Growth Guide',
    intro:
      'A Step-Up SIP increases your monthly mutual fund contribution annually as your income grows. This helps neutralize inflation and accelerates compounding during peak earning years.',
    formulaLabel: 'Annual Step-Up Compounding Model',
    formula: 'Year k Monthly SIP = P₀ × (1 + g)^(k − 1), compounded monthly at r / 12',
    formulaNote:
      'Where P₀ is your starting monthly SIP, g is the annual step-up percentage, and r is the expected annual rate of return.',
    tableTitle: 'Flat SIP vs 10% Annual Step-Up SIP (Starting ₹10,000/mo at 12% p.a.)',
    columns: ['Tenure', 'Flat SIP Corpus', '10% Step-Up Corpus', 'Extra Wealth Created'],
    rows: [
      ['5 Years', '₹8.25 Lakh', '₹9.76 Lakh', '+₹1.51 Lakh'],
      ['10 Years', '₹23.23 Lakh', '₹33.36 Lakh', '+₹10.13 Lakh'],
      ['15 Years', '₹50.46 Lakh', '₹88.16 Lakh', '+₹37.70 Lakh'],
      ['20 Years', '₹99.91 Lakh', '₹2.04 Crore', '+₹1.04 Crore'],
    ],
  },
  delay: {
    heading: 'How Delaying a Mutual Fund SIP Erodes Compounding',
    intro:
      'Because mutual fund returns compound exponentially in later years, postponing your SIP start date removes your highest-growth compounding years near the end of your horizon.',
    formulaLabel: 'Cost of Delay Formula',
    formula: 'Cost of Delay = Corpus(n months) − Corpus(n − d months)',
    formulaNote:
      'Where n is your target investment horizon in months and d is the number of months delayed while keeping the target maturity date fixed.',
    tableTitle: 'Impact of Delaying a ₹10,000/mo SIP (Target Age Horizon: 20 Years at 12% p.a.)',
    columns: ['Delay Duration', 'Effective Tenure', 'Projected Corpus', 'Wealth Lost to Delay'],
    rows: [
      ['0 Years (Start Today)', '20 Years', '₹99.91 Lakh', '₹0'],
      ['1 Year Delay', '19 Years', '₹87.55 Lakh', '₹12.36 Lakh'],
      ['3 Years Delay', '17 Years', '₹66.77 Lakh', '₹33.14 Lakh'],
      ['5 Years Delay', '15 Years', '₹50.46 Lakh', '₹49.45 Lakh'],
    ],
  },
  wealth: {
    heading: 'Goal-Based Mutual Fund Planning & Reverse SIP Formula',
    intro:
      'Working backward from a concrete financial milestone—such as ₹1 Crore retirement savings, higher education, or a home down payment—turns an abstract number into an actionable monthly SIP.',
    formulaLabel: 'Required Monthly SIP Formula',
    formula: 'P = M × i / [ ((1 + i)^n − 1) × (1 + i) ]',
    formulaNote:
      'Where M is your target wealth corpus, i is the expected monthly return rate (annual rate ÷ 12 ÷ 100), and n is total monthly installments.',
    tableTitle: 'Monthly SIP Required to Reach ₹1 Crore (at 12% Expected Annual Return)',
    columns: ['Investment Horizon', 'Required Monthly SIP', 'Total Amount Invested', 'Compounding Gains'],
    rows: [
      ['10 Years', '₹43,041 / mo', '₹51.65 Lakh', '₹48.35 Lakh'],
      ['15 Years', '₹20,017 / mo', '₹36.03 Lakh', '₹63.97 Lakh'],
      ['20 Years', '₹10,009 / mo', '₹24.02 Lakh', '₹75.98 Lakh'],
      ['25 Years', '₹5,270 / mo', '₹15.81 Lakh', '₹84.19 Lakh'],
    ],
  },
  lumpsum: {
    heading: 'Mutual Fund Lumpsum Formula, CAGR & STP Comparison',
    intro:
      'One-time lumpsum investments put all your capital to work from Day 1. Over multi-year horizons, time in the market matters far more than trying to catch exact market bottoms.',
    formulaLabel: 'Lumpsum Compounding Formula',
    formula: 'A = P × (1 + r)^t',
    formulaNote:
      'Where P is your one-time principal invested, r is expected annual return (CAGR), and t is investment duration in years.',
    tableTitle: 'Growth of ₹5,00,000 One-Time Mutual Fund Investment Across Return Rates',
    columns: ['Duration', 'At 10% p.a.', 'At 12% p.a.', 'At 14% p.a.'],
    rows: [
      ['5 Years', '₹8.05 Lakh', '₹8.81 Lakh', '₹9.63 Lakh'],
      ['10 Years', '₹12.97 Lakh', '₹15.53 Lakh', '₹18.54 Lakh'],
      ['15 Years', '₹20.89 Lakh', '₹27.37 Lakh', '₹35.69 Lakh'],
      ['20 Years', '₹33.64 Lakh', '₹48.23 Lakh', '₹68.72 Lakh'],
    ],
  },
  emi: {
    heading: 'Loan EMI Formula & Prepayment Interest Savings Guide',
    intro:
      'Understanding how reducing-balance EMIs split between principal and interest helps you decide when to prepay debt versus channel surplus cash into mutual fund SIPs.',
    formulaLabel: 'Reducing-Balance EMI Formula',
    formula: 'EMI = P × r × (1 + r)^n / [(1 + r)^n − 1]',
    formulaNote:
      'Where P is loan principal, r is monthly interest rate (annual rate ÷ 12 ÷ 100), and n is loan tenure in months.',
    tableTitle: 'Monthly EMI on a ₹50 Lakh Home Loan at 8.5% p.a. by Tenure',
    columns: ['Loan Tenure', 'Monthly EMI', 'Total Interest Paid', 'Total Repayment'],
    rows: [
      ['10 Years', '₹61,993 / mo', '₹24.39 Lakh', '₹74.39 Lakh'],
      ['15 Years', '₹49,237 / mo', '₹38.63 Lakh', '₹88.63 Lakh'],
      ['20 Years', '₹43,391 / mo', '₹54.14 Lakh', '₹1.04 Crore'],
      ['25 Years', '₹40,261 / mo', '₹70.78 Lakh', '₹1.21 Crore'],
    ],
  },
  insurance: {
    heading: 'Human Life Value (HLV) Formula & Term Cover Sizing',
    intro:
      'Before building long-term mutual fund wealth, protecting your family’s monthly living expenses with adequate term life cover ensures financial goals stay intact no matter what happens.',
    formulaLabel: 'Inflation-Adjusted Income Replacement Model',
    formula: 'Recommended Cover = Annual Household Expense × Inflation-Adjusted Earning Years Factor',
    formulaNote:
      'Always deduct existing liquid investments and add outstanding home/personal liabilities when finalizing your pure term cover sum assured.',
    tableTitle: 'Illustrative Term Cover Benchmark by Age & Annual Income (10x–15x Rule)',
    columns: ['Age Bracket', 'Recommended Cover Multiple', 'Example (₹12 Lakh/yr Income)', 'Key Priority'],
    rows: [
      ['25–35 Years', '15x – 20x Annual Income', '₹1.8 Cr – ₹2.4 Cr', 'Lock in low premiums early'],
      ['36–45 Years', '12x – 15x Annual Income', '₹1.4 Cr – ₹1.8 Cr', 'Cover mortgage & child education'],
      ['46–55 Years', '8x – 10x Annual Income', '₹96 Lakh – ₹1.2 Cr', 'Bridge until retirement corpus'],
    ],
  },
};
