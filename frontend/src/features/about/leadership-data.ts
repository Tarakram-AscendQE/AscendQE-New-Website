// People on the About page: the founder's message, then the team cards (text supplied by AscendQE).
import mahendraPhoto from '@/assets/about/mahendra.webp';
import manojPhoto from '@/assets/about/manoj.webp';
import nagPusuluriPhoto from '@/assets/about/nag-pusuluri.webp';
import ravichandPhoto from '@/assets/about/ravichand-kavuri.webp';
import swaroopPhoto from '@/assets/about/swaroop.webp';
//import intern from '@/assets/about/tungtungsahur.jpg'

export interface LeaderProfileData {
  id: string;
  photo: string;
  photoAlt: string;
  /** Small label above the heading ("From the founder"). */
  label: string;
  heading: string;
  paragraphs: string[];
  name: string;
  role: string;
}

export interface TeamMemberData {
  id: string;
  photo: string;
  name: string;
  /** Team the person speaks for ("From our leadership team"). */
  discipline: string;
  role: string;
  statement: string;
  intro: string;
  /** Shown under "Read full perspective". */
  perspective: string[];
}

export const FOUNDER: LeaderProfileData = {
  id: 'nag-pusuluri',
  photo: nagPusuluriPhoto,
  photoAlt: 'NAG Pusuluri, Founder and CEO of AscendQE',
  label: 'From the founder',
  heading: 'Why I started AscendQE.',
  paragraphs: [
    'For most of my career I watched teams answer the wrong question. Leaders asked, “Can we ship this?” Teams answered with test counts and dashboards. Neither is a decision.',
    'AI has made that gap impossible to ignore. Code is written faster than anyone can review it, and AI agents now act inside businesses. What closes the gap is proof: a clear definition of ready, evidence anyone can check, and someone independent willing to sign the decision.',
    'That is what we do. Start with one system. I’ll be in the room for the readout.',
  ],
  name: 'NAG Pusuluri',
  role: 'Founder & CEO, AscendQE',
};

export const TEAM: TeamMemberData[] = [
  {
    id: 'ravichand-kavuri',
    photo: ravichandPhoto,
    name: 'Ravichand Kavuri',
    discipline: 'From our product innovation team',
    role: 'Director – Product Innovation, AscendQE',
    statement: 'Transforming emerging technology into enterprise-grade product innovation.',
    intro:
      'With over 25 years in enterprise application development, program leadership and global delivery, I believe innovation matters when it solves real problems, earns user trust and delivers measurable value.',
    perspective: [
      'As Director – Product Innovation, I bring together customer needs, emerging technologies and product strategy to shape solutions that are practical, scalable and built to last.',
      'Across 25 years, I have led complex programs from start to finish. That work has spanned solution design and database architecture through implementation and client delivery. ',
      'I have managed onsite and offshore teams, and I have owned planning, scope, risk management and stakeholder communication. ',
      'I combine Agile methodologies with strong delivery governance to keep projects on schedule, within budget and aligned with business priorities.',
      'In an era of AI-assisted development, I believe lasting innovation depends on continuous discovery, disciplined experimentation and the responsible adoption of AI.',
      'My goal is to turn promising ideas into dependable products that create lasting value for the organizations they serve.',
    ],
  },
  {
    id: 'naga-swaroop-kothuri',
    photo: swaroopPhoto,
    name: 'Naga Swaroop Kothuri',
    discipline: 'From our leadership team',
    role: 'CPO & Director – Product Delivery & Office Operations, AscendQE',
    statement: 'Driving vision to excellence through disciplined leadership and delivery.',
    intro:
      'Shaped by years of leading Quality Assurance and delivery functions, I believe successful enterprises are built on strong leadership, flawless execution and seamless operations.',
    perspective: [
      'As CPO & Director at AscendQE, I lead product delivery, strengthen operational efficiency and align teams around shared business objectives.',
      'Quality leadership: As a QA Manager and QA Lead across diverse organizations, I have built high-performing testing teams and made quality a non-negotiable standard.',
      'Delivery excellence: As a Delivery Manager, I have consistently delivered testing projects on schedule, with an unwavering commitment to on-time delivery backed by disciplined planning and proactive risk management.',
      'My goal is to align product vision with execution, institutionalize efficient processes and enable sustainable organizational growth.',
    ],
  },
  {
    id: 'manoj-adapa',
    photo: manojPhoto,
    name: 'Manoj Adapa',
    discipline: 'From our AI solutions team',
    role: 'AI Solutions Architect | AI Product Development',
    statement: 'Turning AI innovation into intelligent enterprise solutions.',
    intro:
      'With 15 years in Quality Engineering, I architect AI solutions across diverse applications, using AI to make testing smarter and QE to make AI trustworthy.',
    perspective: [
      'As an AI Solutions Architect, I design intelligent systems that solve real-world business challenges across domains.',
      'AI expertise: I build agentic AI applications, from autonomous agents to multi-agent systems, along with RAG pipelines that ground LLMs in enterprise knowledge. I use Neo4j knowledge graphs and vector databases for context-aware reasoning and retrieval.',
      'AI in QE: AI-driven test design, intelligent automation and agent-assisted quality workflows.',
      'QE in AI: Testing, evaluating and validating models and agents for accuracy, reliability and responsible behavior.',
      'At AscendQE, I help shape AI-powered products that are innovative, dependable and ready for the enterprise.',
    ],
  },
  {
    id: 'mahendra-varma',
    photo: mahendraPhoto,
    name: 'Mahendra Varma',
    discipline: 'From our growth & GTM team',
    role: 'Business Development & Growth Lead, AscendQE',
    statement: 'Translating technology value into business growth.',
    intro:
      'With a decade of expertise in digital marketing and enterprise business development, I believe sustainable growth comes from aligning innovation with what the market actually needs.',
    perspective: [
      'As Business Development & Growth Lead, I build market presence, cultivate strategic alliances and open new revenue avenues for enterprise technology solutions.',
      'Digital marketing & strategy: I architect insight-driven marketing and go-to-market strategies that raise brand equity, generate qualified demand and drive scalable organizational growth.',
      'Business development: I identify and pursue high-value opportunities, nurture enduring client and partner relationships, and convert market intelligence into measurable revenue impact.',
      'At AscendQE, I position our AI-powered Quality Engineering solutions at the intersection of enterprise priorities and market opportunity, through targeted GTM initiatives and strategic partnerships. I believe the future of Quality Engineering lies in the convergence of human expertise and AI-driven intelligence.',
    ],
  },
  /*{
    id: 'intern',
    photo: intern,
    photoAlt: 'Intern of AscendQE',
    label: 'Main reason behind previous website development changes and wanted to keep his pic private',
    heading: 'Sigma Skibidi Ohio Rizzler with a positive canthal tilt',
    paragraphs: [
      'I focus on Learning and i mew everyday my Aura -99 around people but +999 when iam alone .',
      'TungTungSahur Big fan bro.',
    ],
    name: 'Pavan',
    role: 'Intern',
  },*/
];
