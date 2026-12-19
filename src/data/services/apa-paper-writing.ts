// src/data/services/apa-paper-writing.ts
// All copy and config for the APA Paper Writing page.
// PLACEHOLDER = replace with a real value before launch.
// VERIFY = keep only if your process really delivers it.

export const apaPaperWriting = {
  slug: 'apa-paper-writing',

  seo: {
    title: 'APA Paper Writing Service | APA Format Experts', // BaseLayout adds "| ThesisArcPro"
    description:
      'APA paper writing service by verified experts. Correct APA 7 formatting, cited sources, plagiarism and AI reports, and payment held until you approve.', // PLACEHOLDER: check 140-160 chars
  },

  hero: {
    title: 'Get your APA paper written in perfect APA 7 format',
    sub: 'Tell us your topic, level and deadline. We match you with a writer who knows APA style.',
  },

  buttons: {
    heroOrder: 'Start my APA paper order →',
    pricingOrder: 'Place your APA paper order',
    finalOrder: 'Start my APA paper order →',
  },

  orderUrl: '/order/',

  pricing: {
    basePerPage: 6, // $6 per page, the lowest price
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
  defaultService: 'Research paper',

  // Section 2: writers, pulled live from Supabase at build time
  writers: {
    show: true,
    count: 4,
    heading: 'Top APA paper writers ready to help you',
    sub: 'Hire writers who work in APA 7 every day.', // VERIFY: confirm wording
  },

  // Section 3: pricing
  included: [
    'APA 7 title page',
    'Formatted in-text citations',
    'Reference list in APA 7',
    'Editor quality check',
    'Unlimited free revisions',
  ],
  additional: [
    { label: 'Early draft', price: '$6' },
    { label: '1-page abstract', price: '$8' },
    { label: 'Plagiarism and AI report', price: '$5' },
    { label: 'Detailed outline', price: '$4' },       
  ],

  // Section 4: how it works
  processSteps: [
    {
      title: 'Share your brief',
      text: 'Give us your topic, length, deadline, and any APA instructions from your tutor. Add files if you have them.',
    },
    {
      title: 'Fund your order',
      text: 'Your payment is held by ThesisArcPro. Nothing is paid to an expert until you approve.',
    },
    {
      title: 'Compare offers',
      text: 'Writers send an offer with a message. Check their APA experience, reviews, and results, then choose.',
    },
    {
      title: 'Work with your writer',
      text: 'Share sources, answer questions, and follow progress in one private chat.',
    },
    {
      title: 'Review and approve',
      text: 'Check the finished paper and request changes if needed. Your writer is paid after you approve.',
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
      text: 'You get a review window to read the finished paper. The length is set in your policy.', // VERIFY: review window length
    },
    {
      title: 'Then they are paid',
      text: 'The writer is paid only after you approve, or the review window ends. Refunds follow our Refund Policy.',
    },
  ],

  // Section 6: what your expert can do
  expertPowers: [
    { title: 'Your APA brief', text: 'Written to the APA requirements your tutor set, including the sections and word count.' },
    { title: 'Your reading list', text: 'Your course readings, used alongside peer-reviewed sources where they help.' },
    { title: 'Your level', text: 'Written for your stage, from first year to postgraduate.' },
    { title: 'Your APA 7 format', text: 'Title page, headings, in-text citations, and reference list checked against APA 7.' },
    { title: 'Your feedback', text: 'Share past comments so your writer can address what your tutor flagged.' },
    { title: 'Your rubric', text: 'Your marking criteria, so the paper is written to the points your tutor will grade.' },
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
    show: false, // VERIFY: true only once both reports are included
    heading: 'Every final paper comes with its own receipts.',
    text: 'Each final submission includes the reports below.',
    items: [
      { title: 'Your paper', text: 'Written to your brief, in APA 7.' },
      { title: 'Plagiarism report', text: 'Shows what the paper was checked against.' },
      { title: 'AI report', text: 'Included with every final submission.' },
    ],
  },

  // Section 10: FAQ
  faq: [
    {
      q: 'What is APA 7 and do you follow it exactly?',
      a: 'APA 7 is the American Psychological Association style used for in-text citations, reference lists, headings, and formatting. Our writers format papers to APA 7 and check the title page, citations, and references before delivery.',
    },
    {
      q: 'Can you format an existing paper in APA?',
      a: 'Yes. We offer formatting-only orders for existing papers at $6 per page. Formatting includes the APA 7 title page, headings, in-text citations, and reference list.',
    },
    {
      q: 'What if I am not satisfied with my APA paper?',
      a: 'If the work does not meet your instructions, you can request free revisions. Refunds are reviewed under our Refund Policy: a full refund applies if no writer has been assigned, and quality disputes are checked by our quality team.',
    },
    {
      q: 'How many revisions can I request, and how long do I have?',
      a: 'All revisions are free. You can request as many as you need until you approve the final draft.',
    },
    {
      q: 'Which other citation styles do you cover?',
      a: 'MLA, Harvard, Chicago, and others your course requires.',
    },
    {
      q: 'How does payment work?',
      a: 'You pay into an escrow hold. Your writer is paid only after you approve the work or the review period ends.',
    },
  ],

  // Section 11: final CTA
  finalCta: {
    heading: 'Ready to start your APA paper?',
    text: 'Tell us your topic and deadline. You see the price before you pay.',
  },
};