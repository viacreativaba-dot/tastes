/* Mock data: AUTOM, automation agency for small companies. Prices in USD. */

export const BRAND = {
  name: 'AUTOM',
  email: 'hello@autom.example',
  phone: '+1 (415) 555-0142',
  address: '88 Bluxome St, San Francisco, CA 94107',
};

export const NAV = [
  { href: '#workflows', label: 'Workflows' },
  { href: '#process', label: 'Process' },
  { href: '#results', label: 'Results' },
  { href: '#roi', label: 'ROI' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export type IconKey = 'inbox' | 'invoice' | 'crm' | 'chat';
export const WORKFLOWS: { icon: IconKey; title: string; text: string; saves: string; items: string[] }[] = [
  { icon: 'inbox', title: 'Inbox triage', text: 'Every email read, labelled, answered when it is routine and routed to the right person when it is not.', saves: '9 h / week', items: ['Drafts replies in your tone', 'Flags anything urgent in 60 seconds', 'Works with Gmail and Outlook'] },
  { icon: 'invoice', title: 'Invoice processing', text: 'Invoices and receipts are read, matched to purchase orders and pushed into your books without typing.', saves: '12 h / week', items: ['PDF, photo and email intake', 'Matches POs and flags mismatches', 'Posts to QuickBooks and Xero'] },
  { icon: 'crm', title: 'CRM sync', text: 'Leads, deals and contacts stay identical in every tool, so nobody copies data between tabs again.', saves: '6 h / week', items: ['Two-way sync, no duplicates', 'Enriches new leads automatically', 'HubSpot, Pipedrive, Salesforce'] },
  { icon: 'chat', title: 'Support chatbot', text: 'A chatbot trained on your own docs answers customers around the clock and hands over with full context.', saves: '15 h / week', items: ['Answers from your help centre', 'Hands over to a human in one click', 'Web, WhatsApp and email'] },
];

export const STEPS = [
  { n: '01', title: 'Audit', text: 'A 45-minute call and a look at your tools. We map where hours leak and rank workflows by payback.', time: 'Week 0' },
  { n: '02', title: 'Design', text: 'You get a one-page plan: what is automated, what stays human, what it costs and what it saves.', time: 'Week 1' },
  { n: '03', title: 'Build', text: 'We build and test on your real data in a sandbox. You approve every step before it goes live.', time: 'Weeks 2 to 3' },
  { n: '04', title: 'Run', text: 'We monitor every run, fix breakages within one business day and report results each month.', time: 'From week 4' },
];

export const CASES: { n: number; suffix: string; decimals?: number; label: string; client: string; text: string }[] = [
  { n: 38, suffix: ' h', label: 'saved per week', client: 'Harbor & Vine Logistics', text: 'Invoice and delivery-note processing for a 14-person freight broker.' },
  { n: 92, suffix: '%', label: 'tickets answered by the bot', client: 'Northfield Dental Group', text: 'Booking and insurance questions across three clinics, handed over when unsure.' },
  { n: 4.1, suffix: ' wks', decimals: 1, label: 'to full payback', client: 'Kiln & Co Ceramics', text: 'Order, inventory and CRM sync between Shopify, Airtable and HubSpot.' },
  { n: 61, suffix: '%', label: 'faster first reply', client: 'Ridgeway Property Mgmt', text: 'Tenant inbox triage with urgent repairs escalated within a minute.' },
];

export type PlanKey = 'starter' | 'growth';
export const PLANS: { key: PlanKey; name: string; tag: string; price: number; setup: number; lead: string; items: string[]; cta: string; popular?: boolean }[] = [
  { key: 'starter', name: 'Starter Automation', tag: 'For small teams beginning their journey', price: 499, setup: 1500, lead: 'What’s included:', items: ['Workflow setup (1 to 3 systems)', 'Basic AI chatbot', 'CRM integration', 'Email support'], cta: 'Get Starter Package' },
  { key: 'growth', name: 'Growth Automation', tag: 'For scaling businesses', price: 1199, setup: 3000, lead: 'Everything in Starter, plus:', items: ['Advanced workflow automation', 'Multi-channel AI chatbot', 'Invoice and inbox automation', 'Dashboard and monthly reporting'], cta: 'Get Growth Package', popular: true },
];

export const FAQ = [
  { q: 'How long until the first workflow is live?', a: 'Most small companies have their first workflow running in two to three weeks. The audit and design take about a week; the build and testing on your real data take the rest.' },
  { q: 'Do we need to replace our current software?', a: 'No. We connect to what you already use: Gmail, Outlook, QuickBooks, Xero, HubSpot, Pipedrive, Shopify, Slack and about 300 other tools. Nothing is migrated.' },
  { q: 'What happens when the AI is not sure?', a: 'It stops and asks. Anything below the confidence threshold you set goes to a named person with the context attached, and every decision is logged so you can audit it.' },
  { q: 'Is our data safe?', a: 'Your data stays in your accounts. We use encrypted connections, least-privilege access, and models that do not train on your content. A data processing agreement is included in every plan.' },
  { q: 'Can we cancel?', a: 'Yes. Plans run month to month, or yearly with 10% off. If you leave, you keep the workflows and a full handover document. The setup fee is a one-off.' },
  { q: 'What if something breaks?', a: 'We monitor every run. Failed runs raise an alert, and we fix breakages within one business day on Starter and within four hours on Growth.' },
];

export const SLOTS = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];
export const TOPICS = ['Inbox triage', 'Invoice processing', 'CRM sync', 'Support chatbot', 'Not sure yet'];
