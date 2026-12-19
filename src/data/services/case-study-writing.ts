// src/data/services/case-study-writing.ts
// All copy and config for the Case Study Writing page.
// PLACEHOLDER = replace with a real value before launch.
// VERIFY = keep only if your process really delivers it.

export const caseStudyWriting = {
  slug: 'case-study-writing',

  seo: {
    title: 'Case Study Writing Service | Expert Case Study Writers', // BaseLayout adds "| ThesisArcPro"
    description:
      'Case study writing service by verified experts. Structured analysis, cited sources, clear recommendations, and payment held until you approve.', // PLACEHOLDER: check 140-160 chars
  },

  hero: {
    title: 'Get your case study written by a real expert',
    sub: 'Tell us your subject, level and deadline. We match you with a writer who analyses cases well.',
  },

  buttons: {
    heroOrder: 'Start my case study order →',
    pricingOrder: 'Place your case study order',
    finalOrder: 'Start my case study order →',
  },

  orderUrl: '/order/',

  pricing: {
    basePerPage: 6, // PLACEHOLDER: confirm the case study price per page
    minPages: 1,
    maxPages: 50,
    levels: {
      'High school': 1,
      'College': 1.15,
      'University': 1.3,
      'Masters': 1.6,
      'PhD': 2,
    },
    deadlines: {
      '14 days': 1,
      '7 days': 1.2,
      '3 days': 1.5,
      '48 hours': 1.8,
      '24 hours': 2.2,
    },
  },

  // Set show: true only when the number is verified
  trust: {
    countries: { show: false, value: 120 }, // VERIFY
    experts: { show: false, value: 8 },     // VERIFY
    subjects: { show: false, value: 180 },  // VERIFY
  },

  services: ['Essay', 'Research paper', 'Case study', 'Lit review', 'Dissertation', 'Assignment'],
  defaultService: 'Case study',

  // Section 2: writers, pulled live from Supabase at build time
  writers: {
    show: true,
    count: 4,
    heading: 'Top case study writers ready to help you',
    sub: 'Hire writers experienced in case analysis for your subject.', // VERIFY: confirm wording
  },

  // Section 3: pricing
  included: [
    'Case selection and analysis framework',
    'Formatting and reference list',
    'Editor quality check',
    'Unlimited free revisions',
  ],
  additional: [
    { label: 'Early draft', price: '$6' },
    { label: '1-page abstract', price: '$8' },
    { label: 'Detailed outline', price: '$4' },
    { label: 'Plagiarism and AI report', price: '$5' }, // VERIFY: free or paid (see the open decision)
  ],

  // Section 4: how it works
  processSteps: [
    {
      title: 'Share your brief',
      text: 'Give us the case, your subject, level, deadline, and the questions your tutor set. Add files if you have them.',
    },
    {
      title: 'Fund your order',
      text: 'Your payment is held by ThesisArcPro. Nothing is paid to an expert until you approve.',
    },
    {
      title: 'Compare offers',
      text: 'Writers send an offer with a message. Check their case analysis experience, reviews, and results, then choose.',
    },
    {
      title: 'Work with your writer',
      text: 'Share readings and the case materials, answer questions, and follow progress in one private chat.',
    },
    {
      title: 'Review and approve',
      text: 'Check the finished analysis and request changes if needed. Your writer is paid after you approve.',
    },
  ],

  // Section 5: money flow
  moneyFlow: [
    {
      title: 'You pay',
      text: 'Through your wallet or card. The full amount is shown before you pay.',
    },
    {
      title: 'We hold it',
      text: 'The funds stay in escrow while your writer works. They are not released to the writer yet.',
    },
    {
      title: 'You review',
      text: 'You get a review window to read the finished work. The length is set in your policy.', // VERIFY: review window length
    },
    {
      title: 'Then they are paid',
      text: 'The writer is paid only after you approve, or the review window ends. Refunds follow our Refund Policy.',
    },
  ],

  // Section 6: what your expert can do
  expertPowers: [
    { title: 'Your case brief', text: 'An analysis that answers the questions your tutor set, using the case you were given.' },
    { title: 'Your reading list', text: 'Your course readings, used alongside peer-reviewed sources where they help.' },
    { title: 'Your level', text: 'Written for your stage, from first year to postgraduate.' },
    { title: 'Your style guide', text: 'APA, MLA, Harvard, Chicago, or whatever your course requires.' },
    { title: 'Your feedback', text: 'Share past comments so your writer can address what your tutor flagged.' },
    { title: 'Your rubric', text: 'Your marking criteria, so the analysis is written to the points your tutor will grade.' },
  ],

  // Section 7: trust and vetting
  trustPoints: [
    {
      title: 'Admission by test',
      text: 'Experts complete a timed writing test and an identity check before they can take orders.', // VERIFY: matches your writer application
    },
    {
      title: 'No account sales',
      text: 'Accounts are not sold, rented, or shared. The person on your order is the person we vetted.',
    },
    {
      title: 'Limited offers',
      text: 'Each order closes to new offers once it reaches a set number, so you compare a few serious options.', // VERIFY: set limit
    },
    {
      title: 'Private communication',
      text: 'Contact details are blocked in messages, so all work stays on the platform.', // VERIFY
    },
    {
      title: 'Judged on results',
      text: 'Every expert shows a rating, success rate, and reviews from finished orders.',
    },
    {
      title: 'Clear refund route',
      text: 'Refunds follow our published Refund Policy, so you know your options before you pay.',
    },
  ],

  // Section 8: reviews. Live from Supabase: real reviews of the top writers.
  reviews: {
    show: true,
    count: 12,
    heading: 'Reviews from students',
    sub: 'Reviews from finished orders.',
  },

  // Section 9: receipts
  receipts: {
    show: false, // VERIFY: true only once the reports are included (see the open decision)
    heading: 'Every final case study comes with its own receipts.',
    text: 'Each final submission includes the reports below.',
    items: [
      { title: 'Your case study', text: 'Written to your brief, in your referencing style.' },
      { title: 'Plagiarism report', text: 'Shows what the work was checked against.' },
      { title: 'AI report', text: 'Included with every final submission.' },
    ],
  },

  // Section 10: FAQ
  faq: [
    {
      q: 'What is a case study, and what does the writer do?',
      a: 'A case study analyses a real or set scenario, identifies the key issues, applies relevant theory, and recommends action. Tell us the case and questions, and we will confirm the approach.',
    },
    {
      q: 'What if I am not satisfied with my case study?',
      a: 'If the work does not meet your instructions, you can request free revisions. Refunds are reviewed under our Refund Policy: a full refund applies if no writer has been assigned, and quality disputes are checked by our quality team.',
    },
    {
      q: 'How many revisions can I request, and how long do I have?',
      a: 'All revisions are free. You can request as many as you need until you approve the final draft.',
    },
    {
      q: 'Which citation styles do you cover?',
      a: 'APA, MLA, Harvard, Chicago, and others your course requires.',
    },
    {
      q: 'How does payment work?',
      a: 'You pay into an escrow hold. Your writer is paid only after you approve the work or the review period ends.',
    },
  ],

  // Section 11: final CTA
  finalCta: {
    heading: 'Ready to start your case study?',
    text: 'Tell us your case and deadline. You see the price before you pay.',
  },
};