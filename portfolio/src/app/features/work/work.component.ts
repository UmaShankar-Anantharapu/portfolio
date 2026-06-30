import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCase {
  title: string;
  description: string;
  role: string;
  achievements: string[];
  stack: string[];
  domain: string;
  demoUrl?: string;
}

interface CompanySection {
  company: string;
  role: string;
  duration: string;
  logoUrl: string;
  projects: ProjectCase[];
}

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section id="work" class="work-section">
      <div class="container">
        <header class="work-header">
          <h1 class="work-title">Work</h1>
          <p class="work-subtitle">My Professional Journey</p>
        </header>

        <div class="journey">
          <div *ngFor="let section of companies; let i = index" class="company-group" [attr.data-index]="i">
            <div class="company-header">
              <div class="company-info">
                <img [src]="section.logoUrl" [alt]="section.company" class="company-logo" loading="lazy" (error)="onLogoError($event, section.company)" />
                <div>
                  <h2 class="company-name">{{ section.company }}</h2>
                  <p class="company-role">{{ section.role }}</p>
                </div>
              </div>
              <span class="company-duration">{{ section.duration }}</span>
            </div>

            <div class="projects-row">
              <div *ngFor="let project of section.projects" class="case-card">
                <div class="case-header">
                  <span class="domain-badge" [style.background]="domainColor(project.domain)">{{ project.domain }}</span>
                  <h3 class="case-title">{{ project.title }}</h3>
                </div>

                <div class="case-role">{{ project.role }}</div>

                <p class="project-description">{{ project.description }}</p>

                <div class="achievements">
                  <span class="achievements-label">Key Achievements</span>
                  <ul class="achievements-list">
                    <li *ngFor="let achievement of project.achievements">{{ achievement }}</li>
                  </ul>
                </div>

                <div class="stack-tags">
                  <span *ngFor="let tech of project.stack" class="stack-tag">{{ tech }}</span>
                </div>

                <a *ngIf="project.demoUrl" [href]="project.demoUrl" target="_blank" class="demo-btn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                  View Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .work-section {
      min-height: 100vh;
      background: var(--primary-color);
      color: var(--text-color);
      padding: 6rem 2rem 4rem;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .work-header {
      text-align: center;
      margin-bottom: 4rem;
    }
    .work-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--secondary-color);
      margin: 0 0 0.5rem;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }
    .work-subtitle {
      font-family: 'Inter', sans-serif;
      font-size: 1.1rem;
      color: var(--text-color-secondary);
      margin: 0;
    }
    .journey {
      display: flex;
      flex-direction: column;
      gap: 3rem;
    }
    .company-group {
      background: rgba(255,255,255,0.02);
      border: 1px solid rgba(38,166,154,0.1);
      border-radius: 16px;
      padding: 2rem;
      transition: border-color 0.3s ease;
    }
    .company-group:hover {
      border-color: rgba(38,166,154,0.3);
    }
    .company-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid rgba(38,166,154,0.15);
    }
    .company-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .company-logo {
      width: 42px;
      height: 42px;
      border-radius: 8px;
      object-fit: contain;
      background: rgba(255,255,255,0.06);
      padding: 4px;
    }
    .company-name {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--text-color);
      margin: 0;
    }
    .company-role {
      font-family: 'Inter', sans-serif;
      font-size: 0.9rem;
      color: var(--secondary-color);
      margin: 0.2rem 0 0;
    }
    .company-duration {
      font-family: 'Inter', sans-serif;
      font-size: 0.85rem;
      color: var(--text-color-secondary);
      flex-shrink: 0;
    }
    .projects-row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.25rem;
    }
    .case-card {
      background: rgba(38,166,154,0.05);
      border: 1px solid rgba(38,166,154,0.12);
      border-radius: 12px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      transition: all 0.3s ease;
    }
    .case-card:hover {
      background: rgba(38,166,154,0.08);
      border-color: rgba(38,166,154,0.3);
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    }
    .case-card.highlight-card {
      animation: pulseHighlight 2.5s ease-in-out;
    }
    @keyframes pulseHighlight {
      0%, 100% {
        box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        border-color: rgba(38,166,154,0.12);
        background: rgba(38,166,154,0.05);
      }
      50% {
        box-shadow: 0 0 35px rgba(38, 166, 154, 0.7);
        border-color: rgba(38, 166, 154, 0.9);
        background: rgba(38, 166, 154, 0.15);
        transform: scale(1.02);
      }
    }
    .case-header {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-bottom: 0.5rem;
    }
    .domain-badge {
      font-family: 'Inter', sans-serif;
      font-size: 0.6rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      color: #fff;
      flex-shrink: 0;
    }
    .case-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-color);
      margin: 0;
    }
    .case-role {
      font-family: 'Inter', sans-serif;
      font-size: 0.8rem;
      color: var(--secondary-color);
      font-weight: 500;
      margin-bottom: 0.5rem;
    }
    .project-description {
      font-family: 'Inter', sans-serif;
      font-size: 0.82rem;
      color: var(--text-color-secondary);
      margin: 0 0 0.75rem;
      line-height: 1.5;
    }
    .achievements {
      margin-bottom: 0.75rem;
    }
    .achievements-label {
      font-family: 'Inter', sans-serif;
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #66bb6a;
      display: block;
      margin-bottom: 0.3rem;
    }
    .achievements-list {
      margin: 0;
      padding-left: 1.1rem;
      list-style: none;
    }
    .achievements-list li {
      font-family: 'Inter', sans-serif;
      font-size: 0.78rem;
      color: var(--text-color-secondary);
      line-height: 1.5;
      margin-bottom: 0.15rem;
      position: relative;
    }
    .achievements-list li::before {
      content: '▹';
      position: absolute;
      left: -1.1rem;
      color: var(--secondary-color);
    }
    .stack-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin-bottom: 1rem;
    }
    .stack-tag {
      font-family: 'Inter', sans-serif;
      font-size: 0.7rem;
      font-weight: 500;
      padding: 0.2rem 0.5rem;
      background: rgba(38,166,154,0.1);
      color: var(--secondary-color);
      border: 1px solid rgba(38,166,154,0.2);
      border-radius: 6px;
    }
    .demo-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      width: 100%;
      font-family: 'Inter', sans-serif;
      font-size: 0.8rem;
      font-weight: 600;
      color: white;
      text-decoration: none;
      padding: 0.55rem 0;
      background: var(--secondary-color);
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.25s ease;
      margin-top: auto;
    }
    .demo-btn:hover {
      background: #1e8a7a;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(38,166,154,0.3);
    }
    @media (max-width: 768px) {
      .work-section { padding: 5rem 1rem 3rem; }
      .work-title { font-size: 2rem; }
      .company-header { flex-direction: column; align-items: flex-start; gap: 0.5rem; }
      .company-name { font-size: 1.1rem; }
      .projects-row { grid-template-columns: 1fr; }
    }
  `]
})
export class WorkComponent implements OnInit, AfterViewInit, OnDestroy {
  private scrollTriggers: ScrollTrigger[] = [];

  readonly companies: CompanySection[] = [
    {
      company: 'Deloitte',
      role: 'Senior Consultant | Frontend Engineering',
      duration: 'Oct 2025 – Present',
      logoUrl: 'https://logo.clearbit.com/deloitte.com',
      projects: [
        {
          title: 'ATLAS',
          role: 'Lead Angular Developer | Micro Frontend Architect',
          description: 'Led modernization of a monolithic enterprise platform spanning 50+ modules, architecting its decomposition into Micro Frontends with zero production downtime.',
          achievements: [
            'Led Angular 16→19 upgrade across the entire platform',
            'Architected Micro Frontend decomposition for 50+ modules',
            'Built shared Dell Design System component library',
            'Delivered zero-downtime modernization'
          ],
          stack: ['Angular', 'TypeScript', 'RxJS', 'Micro Frontend', 'Module Federation', 'Dell Design System', 'Webpack'],
          domain: 'Enterprise',
          demoUrl: '/demo/atlas'
        },
        {
          title: 'Fulfillment Engine',
          role: 'Frontend Developer',
          description: 'Enhanced and stabilized an enterprise fulfillment platform through feature development and critical bug resolution, adopting Dell Design System for new interfaces.',
          achievements: [
            'Delivered 20+ feature enhancements',
            'Resolved critical production bugs improving stability',
            'Implemented new pages with Dell Design System',
            'Strengthened application reliability metrics'
          ],
          stack: ['Angular', 'TypeScript', 'Dell Design System', 'RxJS', 'Material Design'],
          domain: 'Enterprise',
          demoUrl: '/demo/fulfillment-engine'
        }
      ]
    },
    {
      company: 'DigiTele Networks (Greenko Group)',
      role: 'Deputy Manager',
      duration: 'Dec 2024 – Oct 2025',
      logoUrl: 'https://logo.clearbit.com/greenkogroup.com',
      projects: [
        {
          title: 'Celeste',
          role: 'Senior Frontend Engineer',
          description: 'Engineered an enterprise renewable energy monitoring platform from proof-of-concept to production, leveraging Micro Frontend architecture and high-volume data visualization.',
          achievements: [
            'Took platform from POC to production delivery',
            'Engineered end-to-end MFE architecture',
            'Integrated Highcharts & AG-Grid for real-time dashboards',
            'Reduced data loading time by 60%'
          ],
          stack: ['Angular 18', 'TypeScript', 'Micro Frontend', 'Highcharts', 'AG-Charts', 'AG-Grid', 'GraphQL', 'NgRx', 'CI/CD'],
          domain: 'Clean Energy',
          demoUrl: '/demo/celeste'
        }
      ]
    },
    {
      company: 'Brane Enterprises',
      role: 'Team Lead | Solution Leader',
      duration: 'Dec 2022 – Nov 2024',
      logoUrl: 'https://logo.clearbit.com/braneenterprises.com',
      projects: [
        {
          title: 'IOT Dashboard',
          role: 'Team Lead | Frontend Engineer',
          description: 'Led development of a real-time IoT device monitoring platform with Micro Frontend architecture, processing massive data streams through custom canvas visualizations.',
          achievements: [
            'Led frontend team of 7 engineers',
            'Built real-time canvas visualizations with Fabric.js & Konva.js',
            'Processed 1M+ data points per minute',
            'Achieved 99.5% system uptime',
            'Reduced false alerts by 40%'
          ],
          stack: ['Angular 15', 'TypeScript', 'Three.js', 'WebSocket', 'Fabric.js', 'Konva.js', 'AG-Grid'],
          domain: 'IoT',
          demoUrl: '/demo/iot-dashboard'
        },
        {
          title: 'ICO Sphere',
          role: '3D Visualization Engineer',
          description: 'Researched and implemented Three.js for an immersive 3D data visualization platform featuring interactive globe rendering and seamless 3D model integration.',
          achievements: [
            'Researched Three.js feasibility for 3D rendering',
            'Built interactive globe with point-click triggers',
            'Achieved 60fps performance on mobile devices',
            'Integrated Blender GLTF models for seamless rendering'
          ],
          stack: ['Angular 14', 'TypeScript', 'Three.js', 'WebGL', 'Blender', 'GSAP'],
          domain: 'Data Viz',
          demoUrl: '/demo/ico-sphere'
        },
        {
          title: 'NH Cam',
          role: 'Full Stack Developer',
          description: 'Built a security camera management platform with live video streaming, motion detection, and cloud recording — delivering high reliability with minimal latency.',
          achievements: [
            'Reduced video streaming latency by 70%',
            'Achieved 99.8% system uptime',
            'Implemented WebRTC for real-time streaming',
            'Built responsive mobile-first interface'
          ],
          stack: ['Angular 14', 'TypeScript', 'WebRTC', 'Socket.io', 'FFmpeg'],
          domain: 'Security',
          demoUrl: '/demo/nh-cam'
        }
      ]
    },
    {
      company: 'Sree Tech Tammina Software Solutions',
      role: 'Associate Software Developer',
      duration: 'Jun 2020 – Dec 2022',
      logoUrl: '',
      projects: [
        {
          title: 'CIS',
          role: 'Frontend Developer',
          description: 'Built a comprehensive customer information management platform from the ground up, establishing centralized state management and responsive UI patterns.',
          achievements: [
            'Built frontend from scratch with NgRx state management',
            'Managed 100K+ customer records efficiently',
            'Reduced data processing time by 45%',
            'Delivered responsive material-design interface'
          ],
          stack: ['Angular 8', 'TypeScript', 'NgRx', 'RxJS', 'Tailwind CSS', 'Angular Material'],
          domain: 'Enterprise',
          demoUrl: '/demo/cis'
        },
        {
          title: 'CareerTrek',
          role: 'Angular Migration Engineer',
          description: 'Led a major Angular version migration and designed an intelligent form generation system for career assessment and guidance filtering.',
          achievements: [
            'Executed Angular 8→13 migration successfully',
            'Designed dynamic form generation system',
            'Implemented lifestyle-based career filtering',
            'Delivered full feature parity post-migration'
          ],
          stack: ['Angular 8→13', 'TypeScript', 'Tailwind CSS', 'Angular Material', 'REST APIs'],
          domain: 'EdTech',
          demoUrl: '/demo/career-trek'
        },
        {
          title: 'Photoshooto',
          role: 'Full Stack Developer',
          description: 'Created a responsive photography booking platform with optimized media delivery, integrated booking system, and cross-stack implementation.',
          achievements: [
            'Optimized image loading by 60%',
            'Integrated payment and booking system',
            'Achieved mobile-first responsive design',
            'Built full-stack with PHP & MySQL backend'
          ],
          stack: ['Angular 10', 'JavaScript', 'SASS', 'PHP', 'MySQL'],
          domain: 'E-Commerce',
          demoUrl: '/demo/photoshooto'
        }
      ]
    }
  ];

  private readonly domainColors: Record<string, string> = {
    'Enterprise': '#7c4dff',
    'Clean Energy': '#00c853',
    'IoT': '#ff6d00',
    'Data Viz': '#2979ff',
    'Security': '#d50000',
    'EdTech': '#aa00ff',
    'E-Commerce': '#ff9100'
  };

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const category = params['category'];
      if (category) {
        // Delay slightly to allow page elements/animations to initialize
        setTimeout(() => {
          this.scrollToCategory(category);
        }, 500);
      }
    });
  }

  private scrollToCategory(category: string): void {
    // Map Skills Carousel Categories to Project Domains
    let targetDomain = '';
    if (category === 'Frontend' || category === 'Architecture' || category === 'Build & CI/CD') {
      targetDomain = 'Enterprise'; // Delivers ATLAS / Fulfillment Engine
    } else if (category === 'Data Viz') {
      targetDomain = 'Clean Energy'; // Delivers Celeste (Highcharts/Grids dashboard)
    } else if (category === 'Graphics & Canvas') {
      targetDomain = 'Data Viz'; // Delivers ICO Sphere (Three.js 3D Globe)
    } else if (category === 'Data Integration') {
      targetDomain = 'IoT'; // Delivers IoT Dashboard
    }

    if (!targetDomain) return;

    // Find all cards on page and locate the matching domain
    const cards = Array.from(document.querySelectorAll('.case-card'));
    const targetCard = cards.find(card => {
      const badge = card.querySelector('.domain-badge');
      return badge && badge.textContent?.trim().toLowerCase() === targetDomain.toLowerCase();
    });

    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Pulse glow highlight animation to draw attention
      targetCard.classList.add('highlight-card');
      setTimeout(() => {
        targetCard.classList.remove('highlight-card');
      }, 2500);
    }
  }

  ngAfterViewInit(): void {
    this.initScrollAnimations();
  }

  ngOnDestroy(): void {
    this.scrollTriggers.forEach(t => t.kill());
  }

  domainColor(domain: string): string {
    return this.domainColors[domain] || '#7c4dff';
  }

  onLogoError(event: Event, company: string): void {
    const img = event.target as HTMLImageElement;
    const initials = company.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const svg = `data:image/svg+xml,${encodeURIComponent(`<svg width="42" height="42" viewBox="0 0 42 42" xmlns="http://www.w3.org/2000/svg"><rect width="42" height="42" rx="8" fill="rgba(38,166,154,0.12)"/><text x="21" y="27" text-anchor="middle" fill="#26a69a" font-family="Inter,sans-serif" font-size="16" font-weight="700">${initials}</text></svg>`)}`;
    img.src = svg;
  }

  private initScrollAnimations(): void {
    const groups = document.querySelectorAll('.company-group');
    groups.forEach((group, i) => {
      const trigger = ScrollTrigger.create({
        trigger: group as HTMLElement,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(group,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.6, delay: i * 0.1, ease: 'power2.out' }
          );
        },
        once: true
      });
      this.scrollTriggers.push(trigger);
    });
  }
}
