
export const projects = [
  {
    id: 'threatvision',
    title: 'ThreatVision — Real-Time NIDS',
    tags:['Python','AI','Network','Security'],
    summary:'AI-powered intrusion detection with live packet capture and anomaly models.',
    bullets:[
      'Scapy-based packet capture and feature extraction',
      'Real-time anomaly scores with PyTorch autoencoder',
      'Streamlit dashboard + alerting webhooks'
    ],
    metrics:[
      '98.2% precision on CIC-IDS 2017 subset',
      'Sub-200ms end-to-end detection latency'
    ],
    link: 'https://github.com/yourname/threatvision',
    hero: '/assets/threatvision.webp'
  },
  {
    id: 'neomind-sentinel',
    title: 'NeoMind Sentinel — AI OS',
    tags:['AI','OS','Voice','Electron'],
    summary:'Personal assistant OS prototype with voice, sandboxing, and knowledge graph.',
    bullets:[
      'LLM adapters (OpenAI / local) with tool calling',
      'Docker sandbox for safe tool execution',
      'Voice I/O with hotword wake'
    ],
    metrics:[
      'Boot to command latency under 400ms',
      'Offline mode for sensitive environments'
    ],
    link: 'https://github.com/yourname/neomind-sentinel',
    hero: '/assets/neomind.webp'
  },
  {
    id: 'growth-suite',
    title: 'Cyber Marketing Suite',
    tags:['SEO','Automation','React','Node'],
    summary:'Full-funnel automation: lead scraping, enrichment, and outreach orchestration.',
    bullets:[
      'Smart lead scoring and segmenting',
      'Campaign templates with A/B testing',
      'Live dashboards for KPIs'
    ],
    metrics:[
      '3.1x avg CTR lift across pilots',
      'Pipeline velocity +47% in 60 days'
    ],
    link: 'https://github.com/yourname/growth-suite',
    hero: '/assets/growth.webp'
  }
]
