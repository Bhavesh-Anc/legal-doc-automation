// Official sources for California guideline child support.
// This app deliberately does not calculate guideline support: the formula in
// Family Code § 4055 depends on tax computations and tables that change, and
// California Rules of Court rule 5.275 governs which software may be used.
export const SUPPORT_CALCULATOR_LINKS = [
  {
    label: 'Judicial Council list of certified guideline calculators',
    url: 'https://www.courts.ca.gov/programs-initiatives/families-and-children/family-law/ab-1058-child-support-program/guideline-support-calculators',
    note: '(check certification status before relying on a result for a filing)',
  },
  {
    label: 'California DCSS Guideline Calculator',
    url: 'https://childsupport.ca.gov/guideline-calculator/',
    note: '(free; good for estimates)',
  },
] as const
