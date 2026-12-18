type Project = {
  name: string
  description: string
  overview: string
  tools: Array<string>
  link: string
  id: string
  image?: string
  mediaType: 'image' | 'video'
  video?: string
  gallery?: string[]
  paper? :{
    title: string
    url: string
  }
  
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  id: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  id: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Brain Tumor Segmentation using Convolutional Nerual Networks and Vision Transformers',
    description:
      'Compared single-modality and multimodal MRI inputs for tumor segmentation.',

    overview:
      'Built and evaluated deep learning segmentation workflows using single-modality and \
      multimodal (T1, T1CE, T2 and FLAIR scantype) MRI inputs to analyze how richer imaging context impacts tumor prediction quality. Large uppermost image \
      shows prediction using a full Convolutional nerual network (CNN) used in combination with a Vision Transformer; with single modality at the top\
      and multimodality at the bottom. Left column shows a CNN Only approach; single modality up top and multimodality on the bottom.\
      Right column shows a Decoder only configuration using CNN as encoder and Vision transfomer as decoder: again single modality up to and multimodality at the bottom.\
      I show incremental improvement of tumor region prediction when providing all four modalities - further training and implementation of additional architecture would \
      significantly improve predictions as this was a lower bound performance project.',

    tools: [
      'Python',
      'PyTorch',
      'Scipy',
      'NumPy',
      'torch',
    ],
    paper: {
      title: "TransUNet: Rethinking the U-Net architecture design for medical image segmentation through the lens of transformers ",
      url: 'https://www.sciencedirect.com/science/article/pii/S1361841524002056',
    },

    mediaType: 'image',

    link: 'https://github.com/carlosglopezjr/neuroseg-visiontransformer',

    image:'/ModelPrediction.jpg',

    id: 'project1',

    gallery:[
      '/CNN_SM_T1T1CE.png',
      '/Deocder_SM.png',
      '/CNN_MM.png',
      '/DecoderMM.png',
    ]
  },

  {
  name: 'Molecular Geometry Optimization with MMFF94',

  description:
    'Developed a C++ molecular geometry optimization engine using numerical gradients and energy minimization algorithms.',

  mediaType: 'image',

  overview:
    'This project explores molecular geometry optimization by developing a custom C++ implementation of the MMFF94 molecular force field. Molecular forces are computed numerically using central finite differences to guide atomic coordinates toward lower-energy configurations. Two optimization strategies were implemented and evaluated: steepest descent with adaptive step sizing and steepest descent with golden-section line search. The project investigates trade-offs between energy reduction, convergence, and computational cost, while benchmarking potential energy calculations against RDKit across 100 molecular structures and additional perturbed geometries. The software was containerized to support reproducibility and portability.',

  tools: [
    'C++',
    'Python',
    'Armadillo',
    'RDKit',
    'Numerical Optimization',
    'Scientific Computing',
    'Containerization',
  ],

  link: 'https://github.com/carlosglopezjr/mmff94-optimizer',

  image: '/mmff94_landscape.png',

  gallery: [
  ],

  id: 'project2',
  },

  {
    name: 'Machine Learning for Drug Discovery',

    description:
      'Developed a web application for predicting small-molecule bioactivity against therapeutic protein targets using machine learning.',

    mediaType: 'image',

    overview:
      'This project applies quantitative structure-activity relationship (QSAR) modeling to predict the biological activity of small molecules against therapeutic protein targets, including mTOR. The application integrates molecular feature extraction, random forest regression, and an interactive web interface, allowing users to submit molecular compounds and obtain predicted bioactivity values. The project demonstrates the integration of machine learning, cheminformatics, and web development into an accessible computational drug discovery tool.',

    tools: [
      'Python',
      'Machine Learning',
      'Cheminformatics',
      'QSAR Modeling',
      'Random Forest',
      'Web Development',
      'Heroku',
    ],

    link: 'https://computational-drug-app-29c18efaa596.herokuapp.com/',

    image: '/drug_discovery.png',

    gallery: [],

    id: 'project3',
  },

  {
    name: 'E. coli Chemotaxis Simulation',

    description:
      'Modeled bacterial run-and-tumble behavior in chemical concentration fields.',

      mediaType: 'image',

    overview:
      'This project simulates E. coli chemotaxis by modeling how bacteria alternate between stochastic tumbling and directed movement in response to chemical concentration gradients. The simulation supports multiple concentration-field distributions, tracks bacterial trajectories over time, and visualizes how individual cells and populations move relative to a food source. Built with Python, NumPy, SciPy, and Matplotlib, the project demonstrates stochastic modeling, scientific computing, numerical methods, and data visualization.',

    tools: [
      'Python',
      'Scientific Computing',
      'NumPy',
      'Matplotlib',
      'Modeling',
    ],

    link: 'https://github.com/carlosglopezjr/ecolichemotaxis-sim',

    image: '/animated_GMM.gif',

    gallery:[
    ],


    id: 'project3',
  },

  {
    name: 'Banking System',

    description:
      'banking system that supports account management, deposits, transfers, withdrawals, cashback payments, account merging, transaction history, and historical balance lookups.',

      mediaType: 'image',

    overview:
      'A python implementation of a banking system that supports account management, deposits, transfers, withdrawals, cashback payments, account merging, transaction history, and historical balance lookups. The system tracks account balances and outgoing spending while also supporting scheduled transactions such as cashback refunds.',

    tools: [
      'Python',
      'Object Oriented Programming',
      'Priority queues/heaps',
      'Custom object comparison',
      'State Management',
    ],

    link: 'https://github.com/carlosglopezjr/bankingsystem',

    image: '/bankingsystem.jpeg',

    gallery:[
    ],


    id: 'project4',
  }
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'FaunaBio',
    title: 'Assistant Research Scientist',
    start: 'Jul 2022',
    end: 'Feb 2026',
    id: 'work1',
  },
  {
    company: 'Synvivia Inc.',
    title: 'Microbial Engineering Research Associate',
    start: 'Dec 2019',
    end: 'Jun 2022',
    id: 'work2',
  }
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Exploring the Intersection of Design, AI, and Design Engineering',
    description: 'How AI is changing the way we design',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    id: 'blog-1',
  },
  {
    title: 'Why I left my job to start my own company',
    description:
      'A deep dive into my decision to leave my job and start my own company',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    id: 'blog-2',
  },
  {
    title: 'What I learned from my first year of freelancing',
    description:
      'A look back at my first year of freelancing and what I learned',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    id: 'blog-3',
  },
  {
    title: 'How to Export Metadata from MDX for Next.js SEO',
    description: 'A guide on exporting metadata from MDX files to leverage Next.js SEO features.',
    link: '/blog/example-mdx-metadata',
    id: 'blog-4',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/carlosglopezjr',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/cglopezjr/?skipRedirect=true',
  },
]

export const EMAIL = 'cglopezjr@berkeley.edu'
