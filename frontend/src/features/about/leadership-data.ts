// People on the About page: the founder's message, then the team cards (text supplied by AscendQE).
import mahendraPhoto from '@/assets/about/mahendra.webp';
import manojPhoto from '@/assets/about/manoj.webp';
import nagPusuluriPhoto from '@/assets/about/nag-pusuluri.webp';
import ravichandPhoto from '@/assets/about/ravichand-kavuri.webp';
import swaroopPhoto from '@/assets/about/swaroop.webp';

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
    statement: 'Turning emerging technology into meaningful product innovation.',
    intro:
      'With 25 years of experience, I believe innovation matters when it solves real problems, earns user trust and delivers measurable business value.',
    perspective: [
      'As Director – Product Innovation, my focus is on connecting customer needs, emerging technologies and product strategy to shape solutions that are practical, scalable and built for long-term relevance.',
      'In an era of AI-assisted development and rapidly changing expectations, I believe successful product innovation requires continuous discovery, thoughtful experimentation, strong engineering collaboration and responsible adoption of AI.',
      'My goal is to help turn promising ideas into dependable products that improve how people work and create lasting value for the organizations they serve.',
    ],
  },
  {
    id: 'naga-swaroop-kothuri',
    photo: swaroopPhoto,
    name: 'Naga Swaroop Kothuri',
    discipline: 'From our leadership team',
    role: 'CPO & Director – Product Delivery & Office Operations, AscendQE',
    statement: 'Turning Vision Into Excellence Through Leadership & Delivery.',
    intro:
      'I believe successful organizations are built on strong leadership, effective execution, and well-coordinated operations.',
    perspective: [
      'As CPO & Director at AscendQE, I focus on driving product delivery, strengthening operational efficiency, and ensuring teams work together towards shared business goals.',
      'My goal is to align product vision with execution, build efficient processes, and support sustainable organizational growth.',
    ],
  },
  {
    id: 'manoj-adapa',
    photo: manojPhoto,
    name: 'Manoj Adapa',
    discipline: 'From our AI solutions team',
    role: 'AI Solutions Architect | AI Product Development',
    statement: 'Turning AI Innovation Into Intelligent Solutions.',
    intro:
      'I believe the true potential of AI lies in transforming innovative ideas into practical solutions that create meaningful business impact.',
    perspective: [
      'With a focus on AI architecture and product development, I work on designing intelligent solutions that address real-world challenges and drive technology innovation.',
      'At AscendQE, I contribute to building AI-powered products and solutions that enhance software quality, accelerate innovation, and shape the future of Quality Engineering.',
    ],
  },
  {
    id: 'mahendra-varma',
    photo: mahendraPhoto,
    name: 'Mahendra Varma',
    discipline: 'From our growth & GTM team',
    role: 'Business Development & Growth Lead, AscendQE',
    statement: 'Turning Technology Innovation Into Business Growth.',
    intro:
      'In today’s evolving technology landscape, growth comes from connecting innovation with real business needs.',
    perspective: [
      'With experience in digital marketing, growth strategy, and enterprise technology, I focus on building market presence, creating strategic partnerships, and driving business opportunities.',
      'At AscendQE, I work towards connecting AI-powered Quality Engineering solutions with enterprise needs through strategic GTM initiatives, business development, and meaningful partnerships.',
      'I believe the future of Quality Engineering lies in combining human expertise with AI-driven intelligence.',
    ],
  },
];
