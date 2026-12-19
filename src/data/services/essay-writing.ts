// src/data/services/essay-writing.ts
// All copy and config for the Essay Writing page.
// PLACEHOLDER = replace with a real value before launch.
// VERIFY = keep only if your process really delivers it.

export const essayWriting = {
  slug: 'essay-writing',

    seo: {
    title: 'Essay Writing Service | Expert Essay Writers', // BaseLayout adds "| ThesisArcPro"
    description:
      'Essay writing service by verified experts. Plagiarism and AI reports, free revisions, and payment held until you approve. Order your essay today.',
  },

  orderUrl: '/order/',

    hero: {
    title: 'Get your essay written by a real expert',
    sub: 'Tell us your topic, level and deadline. We match you with a qualified writer.',
  },

  pricing: {
    basePerPage: 12, // PLACEHOLDER: exact price per page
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
  defaultService: 'Essay',

    // Button labels. Change the service name here for each service page.
  buttons: {
    heroOrder: 'Start my essay order →',
    pricingOrder: 'Place your essay order',
    finalOrder: 'Start my essay order →',
  },

  // Section 2: writers, pulled live from Supabase at build time
  writers: {
    show: true,  // set to false to hide the section
    count: 4,    // how many writer cards to show
    heading: 'Top essay writers ready to help you',
    sub: 'Hire qualified essay writers in your field.', // VERIFY: confirm wording
  },

  // Section 3: pricing. Replace [price] with exact figures.
  included: [
    'Topic suggestion',
    'Formatting',
    'Title page and reference page',
    'Editor quality check',
    'Unlimited revisions', // VERIFY: confirm your revision limit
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
      title: 'Tell us what you need',
      text: 'Choose the type of work, subject, length, and deadline. Add your instructions and any files.',
    },
    {
      title: 'Fund your order',
      text: 'Your payment is held by ThesisArcPro. Nothing is paid to an expert until you approve.',
    },
    {
      title: 'Compare offers',
      text: 'Experts send an offer with a message. Check their credentials, reviews, and results, then choose.',
    },
    {
      title: 'Work with your expert',
      text: 'Share files, answer questions, and follow progress in one private chat.',
    },
    {
      title: 'Review and approve',
      text: 'Check the finished work and request changes if needed. Your expert is paid after you approve.',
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
      text: 'The funds stay in escrow while your expert works. They are not released to the expert yet.',
    },
    {
      title: 'You review',
      text: 'You get a review window to read the finished work. The length is set in your policy.', // VERIFY: review window length
    },
    {
      title: 'Then they are paid',
      text: 'The expert is paid only after you approve, or the review window ends. Refunds follow our Refund Policy.',
    },
  ],

  // Section 6: what your expert can do
  expertPowers: [
    { title: 'Your prompt, answered', text: 'A position that responds to the question you were actually set.' },
    { title: 'Your reading list', text: 'Your module readings, used alongside new sources where they help.' },
    { title: 'Your level', text: 'Written for your stage, from first year to postgraduate.' },
    { title: 'Your style guide', text: 'APA, MLA, Harvard, Chicago, or whatever your course requires.' },
    { title: 'Your feedback', text: 'Share past comments so your expert can work on what your tutor flagged.' },
    { title: 'Your rubric', text: 'Your marking criteria, so the work is written to the points your tutor will grade.' },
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
    show: true,  // set to false to hide the section
    count: 12,   // how many reviews to show
    heading: 'Reviews from students',
    sub: 'Reviews from finished orders.',
  },

  // Section 9: receipts
  receipts: {
    show: false, // VERIFY: true only once both reports are included
    heading: 'Every final paper comes with its own receipts.',
    text: 'Each final submission includes the reports below.',
    items: [
      { title: 'Your paper', text: 'Written to your brief, in your referencing style.' },
      { title: 'Plagiarism report', text: 'Shows what the paper was checked against.' },
      { title: 'AI report', text: 'Included with every final submission.' },
    ],
  },

  // Section 10: FAQ
  faq: [
    {
      q: 'What is the difference between an essay and a research paper?',
      a: 'An essay argues a position, usually from a short brief. A research paper gathers and analyses sources to answer a question in depth. Tell us your brief and we will confirm which fits.',
    },
    {
      q: 'What if I am not satisfied with my essay?',
      a: 'PLACEHOLDER: describe your refund and revision policy in one or two sentences.',
    },
    {
      q: 'How many revisions can I request, and how long do I have?',
      a: 'PLACEHOLDER: state the number of revisions and the review window.',
    },
    {
      q: 'Which citation styles do you cover?',
      a: 'APA, MLA, Harvard, Chicago, and others your course requires.',
    },
    {
      q: 'How does payment work?',
      a: 'You pay into an escrow hold. Your expert is paid only after you approve the work or the review period ends.',
    },
  ],

  // Section 11: final CTA
  finalCta: {
    heading: 'Ready to get your essay started?',
    text: 'Tell us your brief. You see the price before you pay.',
    button: 'Start my order →',
  },
};