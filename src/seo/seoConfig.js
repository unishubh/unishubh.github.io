export const SITE_URL = 'https://mutualfundcalculators.com';
export const SITE_NAME = 'MutualFund Calculators';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/MFCalc.png`;

export const SEO_CONFIG = {
  sip: {
    id: 'sip',
    file: 'index.html',
    href: './',
    navLabel: 'Mutual Fund & SIP Calculator',
    canonical: `${SITE_URL}/`,
    title: 'Mutual Fund Calculator & SIP Return Calculator | MutualFund Calculators',
    description:
      'Free Mutual Fund Calculator & SIP Return Calculator. Estimate monthly SIP maturity value, inflation-adjusted wealth, step-up boosts, and 5–20 year projections.',
    keywords:
      'Mutual Fund Calculator, SIP Calculator, Mutual Fund SIP Return Calculator, Systematic Investment Plan, Compound Interest Calculator, Equity Mutual Funds',
    ogTitle: 'Mutual Fund Calculator & SIP Return Simulator | MutualFund Calculators',
    ogDescription:
      'Calculate mutual fund SIP returns, inflation-adjusted purchasing power, and compounding wealth growth with interactive charts.',
    appName: 'Mutual Fund & SIP Calculator',
    faqs: [
      {
        q: 'How does a Mutual Fund SIP Calculator work?',
        a: 'A Mutual Fund SIP Calculator uses the future value of an annuity-due formula M = P × ({[1 + i]^n − 1} / i) × (1 + i), where P is your monthly SIP amount, i is the expected monthly rate of return (annual rate ÷ 12 ÷ 100), and n is the total number of monthly installments.',
      },
      {
        q: 'What is a realistic expected return rate for equity mutual fund SIPs in India?',
        a: 'Over 7–15+ year horizons, diversified Indian equity mutual funds (large-cap, flexi-cap, or index funds) have historically delivered roughly 10% to 14% annualized returns, though returns are market-linked and never guaranteed. Conservative debt or hybrid funds typically range between 6% and 9%.',
      },
      {
        q: 'What is the difference between a Mutual Fund SIP and a Lumpsum investment?',
        a: 'An SIP invests a fixed sum every month, leveraging rupee-cost averaging to buy more units during market dips and fewer units at peaks. A lumpsum investment deploys a single bulk amount upfront and works best when investing idle surplus for the long term or via an STP.',
      },
      {
        q: 'Are mutual fund SIP returns taxable in India?',
        a: 'Yes. Each SIP installment is treated as a separate investment for holding-period calculation. Under current Indian tax rules for equity-oriented mutual funds, gains held over 12 months qualify as Long-Term Capital Gains (LTCG) above the annual exemption limit, while holdings under 12 months incur Short-Term Capital Gains (STCG) tax.',
      },
      {
        q: 'Can I pause, increase, or stop my mutual fund SIP anytime?',
        a: 'Yes. Open-ended mutual fund SIPs offer complete flexibility—you can pause installments, increase your monthly contribution with a Step-Up SIP, or redeem units anytime without lock-in (except ELSS tax-saver funds, which carry a 3-year lock-in per installment).',
      },
      {
        q: 'How much SIP is needed to build ₹1 Crore in 15 years?',
        a: 'At an assumed 12% annualized return over 15 years (180 months), a monthly SIP of approximately ₹20,000 can grow to around ₹1 Crore (₹99.91 Lakh, with ₹36 Lakh invested and ₹63.91 Lakh in compounding gains).',
      },
    ],
  },
  stepup: {
    id: 'stepup',
    file: 'stepup.html',
    href: 'stepup.html',
    navLabel: 'Step-Up SIP Calculator',
    canonical: `${SITE_URL}/stepup.html`,
    title: 'Step-Up SIP Calculator – Top-Up Mutual Fund Calculator | MutualFund Calculators',
    description:
      'Calculate mutual fund returns with annual SIP step-up increments (% or ₹). Compare flat SIP vs Step-Up SIP corpus and view a year-by-year growth schedule.',
    keywords:
      'Step Up SIP Calculator, Top Up SIP Calculator, Mutual Fund Step Up Calculator, Annual Increment SIP, Salary Hike SIP Planner',
    ogTitle: 'Step-Up SIP Calculator – Top-Up Mutual Fund SIP Return Planner',
    ogDescription:
      'See how increasing your monthly mutual fund SIP by 10% every year multiplies your long-term corpus compared to a flat SIP.',
    appName: 'Step-Up Mutual Fund SIP Calculator',
    faqs: [
      {
        q: 'What is a Step-Up SIP (Top-Up SIP)?',
        a: 'A Step-Up SIP (or Top-Up SIP) automatically increases your monthly mutual fund contribution every year by a fixed percentage (e.g. 10%) or fixed amount (e.g. ₹1,000), helping your investments keep pace with annual salary hikes and inflation.',
      },
      {
        q: 'How much difference does a 10% annual Step-Up make?',
        a: 'Over a 15-to-20-year horizon at 12% p.a., a 10% annual step-up can grow your final corpus by roughly 75% to 100%+ compared to a flat SIP starting at the same monthly amount, without straining your Year-1 budget.',
      },
      {
        q: 'Should I choose percentage step-up or fixed rupee step-up?',
        a: 'A percentage step-up (8%–15%) scales exponentially alongside salary increments and beats inflation over long horizons, whereas a fixed rupee step-up (e.g. ₹500 or ₹1,000/year) works well if you prefer predictable cash-flow commitments.',
      },
      {
        q: 'Can I modify or stop the step-up instruction later?',
        a: 'Yes. Most AMCs and investment platforms let you pause, edit, or cancel an active SIP top-up mandate online if your income or financial priorities change.',
      },
    ],
  },
  swp: {
    id: 'swp',
    file: 'swp.html',
    href: 'swp.html',
    navLabel: 'SWP Withdrawal Calculator',
    canonical: `${SITE_URL}/swp.html`,
    title: 'SWP Calculator – Mutual Fund Systematic Withdrawal Plan | MutualFund Calculators',
    description:
      'Calculate monthly retirement income and remaining corpus using our Mutual Fund SWP Calculator with optional annual inflation-adjusted withdrawals.',
    keywords:
      'SWP Calculator, Systematic Withdrawal Plan Calculator, Mutual Fund Monthly Income Calculator, Retirement Withdrawal Planner',
    ogTitle: 'SWP Calculator – Mutual Fund Systematic Withdrawal Plan',
    ogDescription:
      'Simulate monthly pension withdrawals from your mutual fund corpus and check how long your wealth lasts.',
    appName: 'Mutual Fund SWP Calculator',
    faqs: [
      {
        q: 'What is an SWP (Systematic Withdrawal Plan) in mutual funds?',
        a: 'An SWP allows you to withdraw a fixed amount from your mutual fund investment at regular intervals (typically monthly), while the remaining capital stays invested and continues earning returns.',
      },
      {
        q: 'What is a safe monthly withdrawal rate for retirement SWP?',
        a: 'Financial planners often reference a 4% to 6% annual withdrawal rate (roughly ₹33,000 to ₹50,000/month per ₹1 Crore corpus) to help your corpus survive market cycles and inflation over 20–30 years.',
      },
      {
        q: 'Is SWP more tax-efficient than Fixed Deposit interest?',
        a: 'Often yes. In an SWP, only the capital gain portion of each monthly redemption is taxed (rather than the entire withdrawal), whereas FD interest is taxed fully every year at your income slab rate.',
      },
    ],
  },
  elss: {
    id: 'elss',
    file: 'elss.html',
    href: 'elss.html',
    navLabel: 'ELSS 80C Tax Saver',
    canonical: `${SITE_URL}/elss.html`,
    title: 'ELSS Calculator – Section 80C Mutual Fund Tax Saver | MutualFund Calculators',
    description:
      'Calculate Section 80C income tax savings with ELSS mutual funds and compare 3-year lock-in ELSS returns against PPF and 5-year Tax-Saver FDs.',
    keywords:
      'ELSS Calculator, Section 80C Tax Saver Calculator, ELSS vs PPF Calculator, Mutual Fund Tax Saving Calculator',
    ogTitle: 'ELSS Tax Saver Calculator – Section 80C Mutual Fund Planner',
    ogDescription:
      'Estimate annual Section 80C tax savings and compare long-term post-tax ELSS returns against PPF and FDs.',
    appName: 'ELSS Section 80C Tax Saver Calculator',
    faqs: [
      {
        q: 'How much tax can I save with ELSS Mutual Funds under Section 80C?',
        a: 'Under the Old Tax Regime, investments up to ₹1,50,000 per financial year in ELSS mutual funds qualify for Section 80C deduction—saving up to ₹46,800/year in taxes (including 4% cess) for investors in the 30% tax bracket.',
      },
      {
        q: 'How does the 3-year ELSS lock-in work for SIP investments?',
        a: 'ELSS has the shortest lock-in among 80C options (3 years). Each monthly SIP installment has its own 3-year lock-in period from its respective allotment date.',
      },
      {
        q: 'Are ELSS returns completely tax-free on redemption?',
        a: 'No. Like other equity mutual funds, ELSS gains exceeding the ₹1.25 Lakh annual exemption limit are subject to 12.5% Long-Term Capital Gains (LTCG) tax upon redemption.',
      },
    ],
  },
  xirr: {
    id: 'xirr',
    file: 'xirr.html',
    href: 'xirr.html',
    navLabel: 'XIRR & CAGR Calculator',
    canonical: `${SITE_URL}/xirr.html`,
    title: 'Mutual Fund XIRR & CAGR Calculator – Actual Return Analyzer | MutualFund Calculators',
    description:
      'Calculate true annualized returns on your mutual funds using CAGR (single lumpsum) or XIRR (multiple SIP & irregular cashflow dates).',
    keywords:
      'XIRR Calculator, Mutual Fund CAGR Calculator, SIP Return Rate Calculator, Portfolio XIRR Calculator',
    ogTitle: 'Mutual Fund XIRR & CAGR Calculator',
    ogDescription:
      'Find your exact annualized mutual fund return across irregular SIPs, top-ups, and redemptions using XIRR or CAGR.',
    appName: 'Mutual Fund XIRR & CAGR Calculator',
    faqs: [
      {
        q: 'What is the difference between CAGR and XIRR in mutual funds?',
        a: 'CAGR measures the annualized growth rate between a single starting investment and ending value. XIRR (Extended Internal Rate of Return) calculates the true annualized return when you make multiple investments or withdrawals on different dates, such as SIPs.',
      },
      {
        q: 'Why do I enter investments as negative numbers in XIRR?',
        a: 'XIRR follows cash-flow sign conventions: money leaving your bank account (investments/SIPs) is negative, and money coming back or current portfolio value is positive.',
      },
      {
        q: 'What is considered a good XIRR for equity mutual funds?',
        a: 'Over 5+ years, beating your benchmark index (such as Nifty 50 or Nifty 500 TRI) and delivering 11%–15% XIRR is generally considered strong performance for diversified equity portfolios.',
      },
    ],
  },
  compare: {
    id: 'compare',
    file: 'compare.html',
    href: 'compare.html',
    navLabel: 'SIP vs FD vs PPF',
    canonical: `${SITE_URL}/compare.html`,
    title: 'SIP vs FD vs PPF Calculator – Post-Tax Wealth Comparison | MutualFund Calculators',
    description:
      'Compare post-tax and inflation-adjusted returns between Mutual Fund SIPs, PPF, and Bank FDs / RDs across 10%, 20%, and 30% income tax slabs.',
    keywords:
      'SIP vs FD Calculator, Mutual Fund vs PPF Calculator, Post Tax Return Comparison India, SIP vs RD Calculator',
    ogTitle: 'SIP vs FD vs PPF Calculator – Post-Tax & Inflation Comparison',
    ogDescription:
      'See the real post-tax wealth difference between Equity Mutual Fund SIPs, PPF, and Bank FDs over 5–20 years.',
    appName: 'SIP vs FD vs PPF Post-Tax Comparison Calculator',
    faqs: [
      {
        q: 'Why does Mutual Fund SIP often beat Bank FD post-tax over 10+ years?',
        a: 'Bank FD interest is taxed every year at your slab rate (up to 30%+), whereas equity mutual fund gains are only taxed upon redemption at lower LTCG rates, allowing pre-tax compounding to work uninterrupted.',
      },
      {
        q: 'When should I still choose FD or PPF over Mutual Fund SIP?',
        a: 'Use Bank FDs or liquid funds for short-term goals (<3 years) and emergency funds where capital safety matters most, and PPF for guaranteed tax-free debt allocation.',
      },
    ],
  },
  quiz: {
    id: 'quiz',
    file: 'quiz.html',
    href: 'quiz.html',
    navLabel: 'Portfolio Health Quiz',
    canonical: `${SITE_URL}/quiz.html`,
    title: 'Portfolio Health Score & Asset Allocation Quiz | MutualFund Calculators',
    description:
      'Check your Portfolio Health Score in 2 minutes. Get an illustrative Equity, Debt & Gold allocation split and recommended monthly SIP plan.',
    keywords:
      'Portfolio Health Score, Mutual Fund Asset Allocation Calculator, Risk Profile Quiz India, SIP Planner Quiz',
    ogTitle: 'Portfolio Health Score & Asset Allocation Quiz',
    ogDescription:
      'Evaluate your savings rate, emergency protection, and ideal Equity/Debt/Gold mutual fund allocation in 2 minutes.',
    appName: 'Portfolio Health Score & Asset Allocation Quiz',
    faqs: [
      {
        q: 'How is the Portfolio Health Score calculated?',
        a: 'It evaluates four pillars: your monthly savings rate relative to income, emergency fund readiness, term life protection, and alignment between age horizon and risk allocation.',
      },
      {
        q: 'Is the recommended Equity/Debt/Gold split personalized financial advice?',
        a: 'No, it is an educational asset-allocation illustration based on common financial planning thumb rules. Always tailor fund choices to your exact goals and risk tolerance.',
      },
    ],
  },
  delay: {
    id: 'delay',
    file: 'delay.html',
    href: 'delay.html',
    navLabel: 'SIP Delay Calculator',
    canonical: `${SITE_URL}/delay.html`,
    title: 'SIP Delay Calculator – Cost of Delaying Mutual Fund SIP | MutualFund Calculators',
    description:
      'Calculate the exact compounding wealth lost by delaying your Mutual Fund SIP by months or years. Compare starting today vs starting later.',
    keywords:
      'SIP Delay Calculator, Cost of Delaying SIP, Mutual Fund Delay Calculator, Compounding Loss Calculator',
    ogTitle: 'SIP Delay Calculator – Cost of Delaying Your Mutual Fund SIP',
    ogDescription:
      'Discover how waiting even 1 to 3 years to start a mutual fund SIP impacts your final retirement or wealth corpus.',
    appName: 'Mutual Fund SIP Delay Calculator',
    faqs: [
      {
        q: 'Why does delaying a mutual fund SIP by just 1–3 years cost so much?',
        a: 'Compounding generates the largest absolute rupee gains in the final years of your investment tenure. Delaying your start cuts off those highest-earning tail years, so even a small delay dramatically reduces final maturity wealth.',
      },
      {
        q: 'Does the SIP Delay Calculator keep the end date fixed?',
        a: 'Yes. It compares investing for your full target tenure starting today versus starting after your chosen delay period up to the same target end date.',
      },
      {
        q: 'How can I recover if I started my mutual fund SIP late?',
        a: 'You can bridge the gap by increasing your monthly SIP amount or using an annual Step-Up SIP (for example, 10%–15% per year) so later contributions compensate for lost compounding years.',
      },
    ],
  },
  wealth: {
    id: 'wealth',
    file: 'wealth.html',
    href: 'wealth.html',
    navLabel: 'Wealth Goal Planner',
    canonical: `${SITE_URL}/wealth.html`,
    title: 'Wealth Goal SIP Calculator – Target Corpus Planner | MutualFund Calculators',
    description:
      'Reverse-calculate the exact monthly SIP needed to reach ₹1 Crore, retirement, home purchase, or child education goals using mutual funds.',
    keywords:
      'Wealth Goal Calculator, Target Corpus SIP Calculator, 1 Crore SIP Calculator, Retirement Mutual Fund Planner',
    ogTitle: 'Wealth Goal SIP Calculator – Target Corpus Planner',
    ogDescription:
      'Plan backward from your target corpus (₹50L, ₹1 Cr, ₹5 Cr) to find the monthly mutual fund SIP required to hit your goal on time.',
    appName: 'Wealth Goal Mutual Fund SIP Planner',
    faqs: [
      {
        q: 'How does the Wealth Goal Calculator determine my required monthly SIP?',
        a: 'It solves the SIP future value equation in reverse for monthly investment P given your target corpus M, investment tenure in years, and expected annual mutual fund return rate.',
      },
      {
        q: 'Should I adjust my target wealth goal for inflation?',
        a: 'Yes. For long-term goals like retirement or higher education 10–20 years away, estimate the inflation-adjusted future cost (typically assuming 6%–8% annual inflation) and enter that future value as your target wealth.',
      },
      {
        q: 'What if the required monthly SIP exceeds my current budget?',
        a: 'You can either extend your investment horizon by a few years, start with what you can afford today and apply an annual Step-Up SIP, or allocate an existing lumpsum toward the goal.',
      },
    ],
  },
  lumpsum: {
    id: 'lumpsum',
    file: 'lumpsum.html',
    href: 'lumpsum.html',
    navLabel: 'Lump Sum Calculator',
    canonical: `${SITE_URL}/lumpsum.html`,
    title: 'Mutual Fund Lumpsum Calculator – One-Time Return Simulator | MutualFund Calculators',
    description:
      'Calculate one-time mutual fund lumpsum maturity value and CAGR gains in real time. Compare lumpsum compounding vs SIP and STP strategies.',
    keywords:
      'Lumpsum Calculator, Mutual Fund Lumpsum Calculator, One Time Investment Calculator, Mutual Fund Return Calculator',
    ogTitle: 'Mutual Fund Lumpsum Calculator – One-Time Investment Simulator',
    ogDescription:
      'Estimate future wealth and annualized compounding returns on one-time mutual fund investments in seconds.',
    appName: 'Mutual Fund Lumpsum Calculator',
    faqs: [
      {
        q: 'What formula does a Mutual Fund Lumpsum Calculator use?',
        a: 'It uses compound growth: A = P × (1 + r)^t, where P is your one-time principal, r is the expected annual rate of return (as a decimal), and t is the investment duration in years.',
      },
      {
        q: 'When is a lumpsum investment better than an SIP?',
        a: 'A lumpsum investment is ideal when you have idle surplus cash (such as a bonus, inheritance, or asset sale proceeds), a long horizon of 5+ years, and valuations are reasonable—historically, investing early gives money more time to compound.',
      },
      {
        q: 'How can I reduce timing risk on a large lumpsum mutual fund investment?',
        a: 'Instead of investing the full amount into equity on a single day, you can park the lump sum in a Liquid or Ultra-Short Duration Debt fund and set up a Systematic Transfer Plan (STP) over 6–12 months into your target equity fund.',
      },
    ],
  },
  emi: {
    id: 'emi',
    file: 'emi.html',
    href: 'emi.html',
    navLabel: 'Loan EMI Calculator',
    canonical: `${SITE_URL}/emi.html`,
    title: 'Loan EMI Calculator – Home, Car & Personal Loan EMI | MutualFund Calculators',
    description:
      'Calculate monthly Loan EMI, total interest payable, and principal-to-interest ratio for home, car, and personal loans with prepayment tips.',
    keywords:
      'EMI Calculator, Home Loan EMI Calculator, Car Loan EMI Calculator, Personal Loan EMI, Interest Breakdown Calculator',
    ogTitle: 'Loan EMI Calculator – Home, Car & Personal Loan Monthly EMI',
    ogDescription:
      'Instantly compute monthly loan EMIs, total interest cost, and principal breakdown for home, auto, and personal loans.',
    appName: 'Loan EMI Calculator',
    faqs: [
      {
        q: 'How is monthly Loan EMI calculated?',
        a: 'EMI is calculated using the reducing-balance formula E = P × r × (1 + r)^n / [(1 + r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the tenure in months.',
      },
      {
        q: 'How can I reduce my total home loan interest burden?',
        a: 'Making partial principal prepayments early in the tenure—such as paying one extra EMI per year or increasing your EMI by 5% annually—cuts years off your loan tenure and saves substantial interest.',
      },
      {
        q: 'Should I prepay a loan or invest the surplus in a Mutual Fund SIP?',
        a: 'Compare your post-tax loan interest rate against expected post-tax mutual fund returns and your risk tolerance. If your home loan costs ~8.5% and your horizon is 10+ years, diversified equity SIPs may potentially outpace loan cost, whereas high-interest personal loans (>11%) should usually be cleared first.',
      },
    ],
  },
  insurance: {
    id: 'insurance',
    file: 'hv.html',
    href: 'hv.html',
    navLabel: 'Term Insurance (HLV)',
    canonical: `${SITE_URL}/hv.html`,
    title: 'Term Life Insurance Calculator (HLV) – Human Life Value | MutualFund Calculators',
    description:
      'Calculate how much term life insurance cover your family needs using Human Life Value (HLV), factoring in monthly expenses, inflation, and retirement age.',
    keywords:
      'Human Life Value Calculator, HLV Calculator, Term Insurance Calculator, Life Insurance Cover Calculator',
    ogTitle: 'Term Life Insurance Calculator – Human Life Value (HLV)',
    ogDescription:
      'Estimate ideal term life insurance coverage tailored to your household expenses, inflation, and years to retirement.',
    appName: 'Human Life Value (HLV) Term Insurance Calculator',
    faqs: [
      {
        q: 'What is Human Life Value (HLV) in life insurance?',
        a: 'Human Life Value (HLV) estimates the total economic support your family would need from today until your retirement age to maintain their standard of living, adjusted for inflation.',
      },
      {
        q: 'Why is pure Term Life Insurance recommended over endowment plans?',
        a: 'Pure term plans deliver high protection (such as ₹1 Crore to ₹2 Crore+ cover) at a low annual premium, allowing you to separate insurance from wealth creation and invest the saved premium into mutual fund SIPs.',
      },
      {
        q: 'How often should I review my term life cover?',
        a: 'Reassess your life cover after major milestones such as marriage, having children, taking a home loan, or significant income/expense changes.',
      },
    ],
  },
  about: {
    id: 'about',
    isInfoPage: true,
    file: 'aboutus.html',
    href: 'aboutus.html',
    navLabel: 'About Us',
    canonical: `${SITE_URL}/aboutus.html`,
    title: 'About Us & Methodology | MutualFund Calculators',
    description: 'Learn about MutualFund Calculators (Niveshala / Prosperity Junction), our financial education mission, and calculation formulas.',
    keywords: 'About MutualFund Calculators, Niveshala, Prosperity Junction, Financial Calculator Methodology',
    ogTitle: 'About Us | MutualFund Calculators',
    ogDescription: 'Transparent mutual fund calculation methodology and financial literacy initiative.',
    appName: 'About MutualFund Calculators',
    faqs: [],
  },
  contact: {
    id: 'contact',
    isInfoPage: true,
    file: 'contactus.html',
    href: 'contactus.html',
    navLabel: 'Contact Us',
    canonical: `${SITE_URL}/contactus.html`,
    title: 'Contact Us | MutualFund Calculators',
    description: 'Contact MutualFund Calculators for support, calculator feedback, or financial planning inquiries.',
    keywords: 'Contact MutualFund Calculators, Financial Calculator Support',
    ogTitle: 'Contact Us | MutualFund Calculators',
    ogDescription: 'Get in touch with MutualFund Calculators.',
    appName: 'Contact MutualFund Calculators',
    faqs: [],
  },
  privacy: {
    id: 'privacy',
    isInfoPage: true,
    file: 'privacy-policy.html',
    href: 'privacy-policy.html',
    navLabel: 'Privacy Policy',
    canonical: `${SITE_URL}/privacy-policy.html`,
    title: 'Privacy Policy | MutualFund Calculators',
    description: 'Privacy policy explaining local browser calculations and data handling on mutualfundcalculators.com.',
    keywords: 'Privacy Policy, MutualFund Calculators',
    ogTitle: 'Privacy Policy | MutualFund Calculators',
    ogDescription: 'How MutualFund Calculators protects your privacy.',
    appName: 'Privacy Policy',
    faqs: [],
  },
  terms: {
    id: 'terms',
    isInfoPage: true,
    file: 'terms-and-conditions.html',
    href: 'terms-and-conditions.html',
    navLabel: 'Terms & Conditions',
    canonical: `${SITE_URL}/terms-and-conditions.html`,
    title: 'Terms & Conditions | MutualFund Calculators',
    description: 'Terms and conditions governing the use of MutualFund Calculators.',
    keywords: 'Terms and Conditions, MutualFund Calculators',
    ogTitle: 'Terms & Conditions | MutualFund Calculators',
    ogDescription: 'Usage terms for mutualfundcalculators.com.',
    appName: 'Terms & Conditions',
    faqs: [],
  },
  disclaimer: {
    id: 'disclaimer',
    isInfoPage: true,
    file: 'disclaimer-page.html',
    href: 'disclaimer-page.html',
    navLabel: 'Disclaimer',
    canonical: `${SITE_URL}/disclaimer-page.html`,
    title: 'Disclaimer | MutualFund Calculators',
    description: 'Regulatory and market-risk disclaimer for MutualFund Calculators.',
    keywords: 'Mutual Fund Disclaimer, Market Risk Notice',
    ogTitle: 'Disclaimer | MutualFund Calculators',
    ogDescription: 'Market risk and educational estimation disclaimer.',
    appName: 'Disclaimer',
    faqs: [],
  },
};

export const SEO_ROUTES = Object.values(SEO_CONFIG);
export const CALCULATOR_ROUTES = SEO_ROUTES.filter((r) => !r.isInfoPage);
