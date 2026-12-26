export const profile = {
  name: 'Moroesi Ramodupi',
  role: 'Backend Software Developer & Acting IT Team Lead',
  location: 'Durban, South Africa (UTC+2 / EMEA Overlap)',
  availability: 'Open to remote (SA & Global) or Durban hybrid',
  emails: ['moroesiramodupi@gmail.com'],
  portrait: '/portrait.jpg',
  cv: '/Moroesi_Ramodupi_Remote_Backend_CV.pdf',
  github: 'https://github.com/MoroesiR',
  linkedin: 'https://www.linkedin.com/in/moroesi-ramodupi-654a4b25a',
  headline: 'I build the systems that lend money and keep track of it.',
  summary: [
    'Since February 2024 I have built and scaled internal loan management systems for 12 companies, where consultants, vetting, quality control, pay master, auditors, collections and HR each work the same file from their own view. Since December 2026 I have also served as Acting IT Team Lead for our three-developer team, overseeing code reviews, sprint priorities, and AWS releases.',
    'Not all of it is one stack. Some of the systems I work on are PHP and MySQL, others are C# on .NET with React in front, and the integrations run through both: Nupay debit order mandates and Nedbank PayShap payments, built so a payment can be retried without being paid twice, and traced afterwards.',
    'The part I enjoy is the part nobody demos. Anyone can show the happy path on a screen. What matters is what the system can tell you at half past four when a debit order came back unpaid and somebody has to explain why.',
  ],
  openTo:
    'Looking for a remote backend or fintech engineering role where I can keep building toward senior engineering. Based in Durban (UTC+2, aligned with EMEA/UK working hours) and open to global remote or Durban hybrid roles. Currently Acting IT Team Lead and co-leading our AWS cloud migration, while building CreditHub in Laravel in my own time.',
}

const STARTED = new Date(2024, 1)

function tenure(): string {
  const now = new Date()
  const months =
    (now.getFullYear() - STARTED.getFullYear()) * 12 + (now.getMonth() - STARTED.getMonth())
  const years = Math.floor(months / 12)
  const rest = months % 12

  return rest === 0 ? `${years} yrs` : `${years} yrs ${rest} mo`
}

export const facts = [
  { value: tenure(), label: 'on a lending platform in production, not a demo' },
  { value: '2 gateways', label: 'Nupay and Nedbank PayShap, integrated end to end' },
  { value: '7 departments', label: 'working one file, each with their own view of it' },
]
