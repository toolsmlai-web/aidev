import { Feature, Testimonial, PricingPlan, FAQItem, Stat, Integration } from './types'

export const stats: Stat[] = [
  { id: '1', label: 'AI Workflows Built', value: '50', suffix: 'K+' },
  { id: '2', label: 'Active Developers', value: '12', suffix: 'K+' },
  { id: '3', label: 'API Requests/Day', value: '2.5', suffix: 'M+' },
  { id: '4', label: 'Uptime', value: '99.99', suffix: '%' },
]

export const features: Feature[] = [
  {
    id: '1',
    title: 'Visual AI Builder',
    description: 'Drag-and-drop interface to build complex AI workflows without writing code. Connect nodes, set parameters, and deploy in minutes.',
    icon: 'Workflow',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: '2',
    title: 'Multi-Model Support',
    description: 'Seamlessly switch between GPT-4, Claude, Gemini, and open-source models. Use the best model for each task in your workflow.',
    icon: 'Brain',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: '3',
    title: 'Real-time Collaboration',
    description: 'Work together with your team in real-time. Share workflows, review changes, and deploy together with built-in version control.',
    icon: 'Users',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: '4',
    title: 'API Integration',
    description: 'Connect to any API with our visual integration builder. Webhooks, REST APIs, GraphQL — all supported with automatic retries.',
    icon: 'Plug',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: '5',
    title: 'Smart Templates',
    description: 'Start with 100+ pre-built templates for common use cases. Customer support, content generation, data analysis, and more.',
    icon: 'LayoutTemplate',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    id: '6',
    title: 'Analytics Dashboard',
    description: 'Monitor performance, track usage, and optimize your AI workflows with detailed analytics and cost tracking.',
    icon: 'BarChart3',
    color: 'from-indigo-500 to-violet-500',
  },
]

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'TechFlow Inc.',
    content: 'AiDevelop.dev reduced our AI integration time from weeks to days. The visual builder is intuitive and the multi-model support is a game-changer.',
    avatar: 'SC',
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    role: 'Lead Developer',
    company: 'DataSync',
    content: 'We built a complete customer support AI in 3 hours. The template library saved us months of development time. Incredible platform.',
    avatar: 'MJ',
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Product Manager',
    company: 'InnovateLab',
    content: 'The collaboration features are outstanding. Our entire team can work on AI workflows simultaneously with zero conflicts.',
    avatar: 'ER',
  },
  {
    id: '4',
    name: 'David Park',
    role: 'Founder',
    company: 'StartupX',
    content: 'From prototype to production in one day. AiDevelop.dev handles scaling, monitoring, and cost optimization automatically.',
    avatar: 'DP',
  },
  {
    id: '5',
    name: 'Aisha Patel',
    role: 'Engineering Manager',
    company: 'CloudScale',
    content: 'We migrated our entire AI stack to AiDevelop.dev and cut our infrastructure costs by 60%. The ROI was immediate.',
    avatar: 'AP',
  },
  {
    id: '6',
    name: 'James Wilson',
    role: 'AI Researcher',
    company: 'DeepMind Labs',
    content: 'The ability to compare different models side-by-side in workflows is revolutionary. Best AI development platform I have used.',
    avatar: 'JW',
  },
]

export const pricingPlans: PricingPlan[] = [
  {
    id: '1',
    name: 'Starter',
    description: 'Perfect for individuals and small projects',
    price: 0,
    period: 'forever',
    features: [
      '5 AI workflows',
      '1,000 API calls/month',
      'Basic templates',
      'Community support',
      'Single model access',
      'Basic analytics',
    ],
    cta: 'Get Started Free',
  },
  {
    id: '2',
    name: 'Pro',
    description: 'For professional developers and teams',
    price: 29,
    period: 'month',
    features: [
      'Unlimited workflows',
      '100,000 API calls/month',
      'All templates + custom',
      'Priority support',
      'Multi-model access',
      'Advanced analytics',
      'Team collaboration',
      'Version control',
    ],
    highlighted: true,
    cta: 'Start Pro Trial',
  },
  {
    id: '3',
    name: 'Enterprise',
    description: 'For organizations with advanced needs',
    price: 99,
    period: 'month',
    features: [
      'Everything in Pro',
      'Unlimited API calls',
      'Custom model hosting',
      'Dedicated support',
      'SSO & SAML',
      'Audit logs',
      'SLA guarantee',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
  },
]

export const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'What is AiDevelop.dev?',
    answer: 'AiDevelop.dev is a visual AI workflow builder that lets you create, deploy, and manage AI-powered applications without writing code. Connect AI models, APIs, and data sources through an intuitive drag-and-drop interface.',
  },
  {
    id: '2',
    question: 'Do I need coding experience?',
    answer: 'No coding experience is required for basic workflows. Our visual builder handles everything. For advanced customizations, you can add custom code nodes using JavaScript or Python.',
  },
  {
    id: '3',
    question: 'Which AI models are supported?',
    answer: 'We support OpenAI (GPT-4, GPT-3.5), Anthropic (Claude), Google (Gemini), and open-source models like Llama and Mistral. You can even bring your own custom models.',
  },
  {
    id: '4',
    question: 'How does pricing work?',
    answer: 'We offer a free tier with 1,000 API calls/month. Pro plans start at $29/month with 100,000 calls. Enterprise plans include unlimited calls and custom pricing.',
  },
  {
    id: '5',
    question: 'Can I self-host?',
    answer: 'Yes! Enterprise plans include self-hosting options with Docker containers. You can deploy on your own infrastructure while maintaining full control over your data.',
  },
  {
    id: '6',
    question: 'Is my data secure?',
    answer: 'Absolutely. We use end-to-end encryption, SOC 2 compliance, and GDPR compliance. Enterprise plans include additional security features like SSO, audit logs, and custom data retention policies.',
  },
]

export const integrations: Integration[] = [
  { id: '1', name: 'OpenAI', category: 'AI Models', icon: 'OpenAI', description: 'GPT-4, GPT-3.5, DALL-E, Whisper' },
  { id: '2', name: 'Anthropic', category: 'AI Models', icon: 'Anthropic', description: 'Claude 3, Claude 2.1' },
  { id: '3', name: 'Google', category: 'AI Models', icon: 'Google', description: 'Gemini Pro, PaLM 2' },
  { id: '4', name: 'Slack', category: 'Communication', icon: 'Slack', description: 'Send messages, create channels' },
  { id: '5', name: 'Discord', category: 'Communication', icon: 'Discord', description: 'Bot integration, webhooks' },
  { id: '6', name: 'Notion', category: 'Productivity', icon: 'Notion', description: 'Create pages, databases' },
  { id: '7', name: 'Airtable', category: 'Database', icon: 'Airtable', description: 'Read, write, update records' },
  { id: '8', name: 'Supabase', category: 'Database', icon: 'Supabase', description: 'PostgreSQL, Auth, Storage' },
  { id: '9', name: 'Stripe', category: 'Payments', icon: 'Stripe', description: 'Payments, subscriptions' },
  { id: '10', name: 'GitHub', category: 'Dev Tools', icon: 'GitHub', description: 'Repos, issues, actions' },
  { id: '11', name: 'Zapier', category: 'Automation', icon: 'Zapier', description: '5,000+ app connections' },
  { id: '12', name: 'Webhook', category: 'Custom', icon: 'Webhook', description: 'Custom HTTP endpoints' },
]

export const workflowSteps = [
  {
    id: '1',
    title: 'Design Your Workflow',
    description: 'Drag and drop nodes to create your AI pipeline. Connect inputs, AI models, and outputs visually.',
    icon: 'MousePointerClick',
  },
  {
    id: '2',
    title: 'Configure & Test',
    description: 'Set parameters for each node, test with sample data, and iterate until perfect.',
    icon: 'Settings',
  },
  {
    id: '3',
    title: 'Deploy & Scale',
    description: 'One-click deployment to production. Auto-scaling handles any load with built-in monitoring.',
    icon: 'Rocket',
  },
]
