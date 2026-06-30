import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, ViewChild, HostListener, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface SkillCategory {
  category: string;
  skills: string[];
  color: string;
}

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="demo-section">
      <div class="demo-header">
        <h1 class="demo-title">Skills</h1>
        <p class="demo-subtitle">Drag to spin &bull; scroll to browse &bull; click a card to zoom</p>
      </div>

      <div class="carousel-scene" #scene
        (mousedown)="onDragStart($event)"
        (mousemove)="onDragMove($event)"
        (mouseup)="onDragEnd()"
        (mouseleave)="onDragEnd()"
        (wheel)="onWheel($event)"
        (click)="onSceneClick()"
        (touchstart)="onTouchStart($event)"
        (touchmove)="onTouchMove($event)"
        (touchend)="onTouchEnd()"
      >
        <div class="carousel" #carousel>
          <div
            class="carousel-card"
            *ngFor="let skill of skills; let i = index"
            [style.transform]="getCardTransform(i)"
            [class.active]="activeIndex === i"
            [class.expanded]="expandedIndex === i"
            [class.dimmed]="expandedIndex !== null && expandedIndex !== i"
            (mouseenter)="onCardHover(i)"
            (mouseleave)="onCardLeave()"
            (click)="onCardClick(i, $event)"
          >
            <div class="card-inner">
              <div class="card-category" [style.color]="skill.color">{{ skill.category }}</div>
              <div class="card-divider" [style.background]="skill.color"></div>
              <div class="card-skills">
                <span
                  class="skill-tag clickable-tag"
                  *ngFor="let s of skill.skills"
                  [style.--tag-color]="skill.color"
                  (click)="onSkillClick(s, $event)"
                >{{ s }}</span>
              </div>
              <div class="explore-btn-wrapper" *ngIf="expandedIndex === i">
                <button
                  class="explore-btn"
                  [style.background]="skill.color"
                  (click)="exploreCategory(skill.category, $event)">
                  Explore Projects &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  `,
  styles: [`
    .demo-section {
      min-height: 100vh;
      background: var(--background-gradient, #0a0a0a);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      overflow: visible;
    }

    .demo-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .demo-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--text-color, #ffffff);
      margin: 0;
      background: linear-gradient(135deg, var(--text-color) 0%, var(--secondary-color, #26A69A) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .demo-subtitle {
      font-family: 'Inter', sans-serif;
      font-size: 1rem;
      color: var(--text-color-secondary, #888);
      margin-top: 0.5rem;
    }

    .carousel-scene {
      perspective: 1200px;
      width: 100%;
      height: 500px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      user-select: none;
      -webkit-user-select: none;
    }

    .carousel-scene.dragging {
      cursor: grabbing;
    }

    .carousel {
      width: 100%;
      height: 100%;
      position: relative;
      transform-style: preserve-3d;
    }

    .carousel-card {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 280px;
      margin-left: -140px;
      height: 340px;
      margin-top: -170px;
      border-radius: 16px;
      cursor: pointer;
      transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.5s ease, opacity 0.4s ease;
      backface-visibility: hidden;
    }

    .carousel-card.expanded {
      z-index: 10;
    }

    .carousel-card.dimmed {
      opacity: 0.12;
      filter: blur(2px);
    }

    .card-inner {
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(20, 20, 20, 0.9) 100%);
      border: 1.5px solid rgba(38, 166, 154, 0.3);
      border-radius: 16px;
      padding: 2rem 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      transition: all 0.4s ease;
    }

    .carousel-card.active .card-inner {
      border-color: var(--secondary-color, #26A69A);
      box-shadow:
        0 12px 40px rgba(0, 0, 0, 0.5),
        0 0 30px rgba(38, 166, 154, 0.2);
      transform: scale(1.08);
    }

    .carousel-card.expanded .card-inner {
      border-color: var(--secondary-color, #26A69A);
      border-width: 2px;
      box-shadow:
        0 16px 60px rgba(0, 0, 0, 0.6),
        0 0 50px rgba(38, 166, 154, 0.25);
      transform: scale(1.25);
    }

    .carousel-card:not(.expanded):not(.dimmed) {
      opacity: 0.6;
    }

    .card-category {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: 2px;
      margin-bottom: 1rem;
    }

    .card-divider {
      width: 40px;
      height: 3px;
      border-radius: 2px;
      margin-bottom: 1.2rem;
    }

    .card-skills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      justify-content: center;
    }

    .skill-tag {
      font-family: 'Inter', sans-serif;
      font-size: 0.75rem;
      padding: 0.25rem 0.6rem;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: var(--text-color, #ccc);
      transition: all 0.3s ease;
    }

    .skill-tag.clickable-tag {
      cursor: pointer;
      pointer-events: auto; // Ensure clicks are received
      
      &:hover {
        background: var(--tag-color, var(--secondary-color, #26A69A));
        color: #fff !important;
        border-color: var(--tag-color, var(--secondary-color, #26A69A));
        transform: scale(1.05);
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
      }
    }

    .carousel-card.active .skill-tag {
      background: rgba(38, 166, 154, 0.1);
      border-color: rgba(38, 166, 154, 0.3);
    }

    .carousel-card.expanded .skill-tag {
      background: rgba(38, 166, 154, 0.15);
      border-color: rgba(38, 166, 154, 0.5);
      font-size: 0.85rem;
      padding: 0.35rem 0.8rem;
    }

    .explore-btn-wrapper {
      margin-top: 1.25rem;
      width: 100%;
      display: flex;
      justify-content: center;
      animation: fadeIn 0.3s ease-out;
    }

    .explore-btn {
      width: 100%;
      padding: 0.6rem 1rem;
      border: none;
      border-radius: 8px;
      color: #fff;
      font-family: 'Inter', sans-serif;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      transition: all 0.2s ease;

      &:hover {
        transform: translateY(-2px);
        filter: brightness(1.15);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(5px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]

})
export class DemoComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('carousel') carouselRef!: ElementRef;
  @ViewChild('scene') sceneRef!: ElementRef;

  skills: SkillCategory[] = [
    { category: 'Frontend', skills: ['Angular 19', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'RxJS', 'NgRx', 'Tailwind CSS'], color: '#26A69A' },
    { category: 'Data Viz', skills: ['Highcharts', 'AG-Grid', 'AG-Charts', 'FusionCharts', 'NGX-Charts', 'Gridster', 'Dell Design System'], color: '#FF8F00' },
    { category: 'Architecture', skills: ['Micro Frontend', 'Module Federation', 'Monorepo', 'Component Libraries'], color: '#7E57C2' },
    { category: 'Data Integration', skills: ['REST APIs', 'GraphQL', 'WebSocket', 'MQTT'], color: '#42A5F5' },
    { category: 'Graphics & Canvas', skills: ['Three.js', 'Fabric.js', 'Konva.js', 'Blender'], color: '#EF5350' },
    { category: 'Build & CI/CD', skills: ['Webpack', 'npm', 'Git', 'CI/CD pipelines', 'Docker'], color: '#66BB6A' }
  ];

  @Output() skillClicked = new EventEmitter<string>();

  activeIndex = -1;
  currentAngle = 0;
  expandedIndex: number | null = null;
  private snapTarget = 0;
  private isSnapping = false;
  private animationId = 0;

  private isDragging = false;
  private isScrolling = false;
  private startX = 0;
  private lastX = 0;
  private velocity = 0;
  private momentumId = 0;
  private autoRotateTimeout: any = null;
  private readonly CARD_ANGLE = 360 / 6;
  @Input() radius = 320;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.startAutoRotate();
  }

  ngOnDestroy(): void {
    this.stopAll();
  }

  ngAfterViewInit(): void {
    this.applyRotation();
  }

  private stopAll(): void {
    cancelAnimationFrame(this.animationId);
    cancelAnimationFrame(this.momentumId);
    clearTimeout(this.autoRotateTimeout);
  }

  getCardTransform(index: number): string {
    const angle = index * this.CARD_ANGLE;
    // Removed translateZ zoom (stays at radius distance for cleaner visual)
    return `rotateY(${angle}deg) translateZ(${this.radius}px)`;
  }

  onCardHover(index: number): void {
    this.activeIndex = index;
  }

  onCardLeave(): void {
    this.activeIndex = -1;
    // Collapse card immediately and resume scrolling when mouse leaves card
    if (this.expandedIndex !== null) {
      this.closeExpanded();
    }
  }

  exploreCategory(category: string, event: Event): void {
    event.stopPropagation();
    this.router.navigate(['/work'], { queryParams: { category: category } });
  }

  onCardClick(index: number, event: MouseEvent): void {
    event.stopPropagation();
    if (this.expandedIndex === index) {
      this.closeExpanded();
      return;
    }
    cancelAnimationFrame(this.momentumId);
    clearTimeout(this.autoRotateTimeout);
    this.snapToCard(index);
    this.expandedIndex = index;
    this.applyRotation();
  }

  onSkillClick(skill: string, event: MouseEvent): void {
    event.stopPropagation(); // Stop click from bubbling and collapsing the card
    this.skillClicked.emit(skill);
  }

  closeExpanded(): void {
    this.expandedIndex = null;
    this.scheduleAutoRotate();
  }

  onSceneClick(): void {
    if (this.expandedIndex !== null) {
      this.closeExpanded();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.expandedIndex !== null) {
      this.closeExpanded();
    }
  }

  private snapToCard(index: number): void {
    const target = -(index * this.CARD_ANGLE);
    let diff = ((target - this.currentAngle) % 360 + 540) % 360 - 180;
    this.snapTarget = this.currentAngle + diff;
    this.isSnapping = true;
  }

  private applyRotation(): void {
    if (this.carouselRef) {
      this.carouselRef.nativeElement.style.transform = `rotateY(${this.currentAngle}deg)`;
    }
  }

  onDragStart(event: MouseEvent): void {
    if (this.expandedIndex !== null || this.isSnapping) return;
    this.isDragging = true;
    this.startX = event.clientX;
    this.lastX = event.clientX;
    this.velocity = 0;
    this.sceneRef.nativeElement.classList.add('dragging');
    cancelAnimationFrame(this.momentumId);
    clearTimeout(this.autoRotateTimeout);
  }

  onDragMove(event: MouseEvent): void {
    if (!this.isDragging) return;
    const delta = event.clientX - this.lastX;
    this.velocity = delta;
    this.currentAngle += delta * 0.5;
    this.lastX = event.clientX;
    this.applyRotation();
  }

  onDragEnd(): void {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.sceneRef.nativeElement.classList.remove('dragging');
    this.startMomentum();
    this.scheduleAutoRotate();
  }

  private startMomentum(): void {
    const friction = 0.92;
    const minVelocity = 0.05;

    const step = () => {
      this.velocity *= friction;
      if (Math.abs(this.velocity) < minVelocity) {
        cancelAnimationFrame(this.momentumId);
        return;
      }
      this.currentAngle += this.velocity * 0.5;
      this.applyRotation();
      this.momentumId = requestAnimationFrame(step);
    };
    this.momentumId = requestAnimationFrame(step);
  }

  onWheel(event: WheelEvent): void {
    if (this.expandedIndex !== null || this.isSnapping) return;
    event.preventDefault();
    this.currentAngle += event.deltaY * 0.3;
    this.applyRotation();
    clearTimeout(this.autoRotateTimeout);
    this.isScrolling = true;
    clearTimeout((this as any).__scrollTimeout);
    (this as any).__scrollTimeout = setTimeout(() => {
      this.isScrolling = false;
      this.scheduleAutoRotate();
    }, 200);
  }

  onTouchStart(event: TouchEvent): void {
    this.isDragging = true;
    this.startX = event.touches[0].clientX;
    this.lastX = event.touches[0].clientX;
    this.velocity = 0;
    cancelAnimationFrame(this.momentumId);
    clearTimeout(this.autoRotateTimeout);
  }

  onTouchMove(event: TouchEvent): void {
    if (!this.isDragging) return;
    const delta = event.touches[0].clientX - this.lastX;
    this.velocity = delta;
    this.currentAngle += delta * 0.5;
    this.lastX = event.touches[0].clientX;
    this.applyRotation();
  }

  onTouchEnd(): void {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.startMomentum();
    this.scheduleAutoRotate();
  }

  private scheduleAutoRotate(): void {
    clearTimeout(this.autoRotateTimeout);
    this.autoRotateTimeout = setTimeout(() => {
      this.startAutoRotate();
    }, 1000); // Shorter 1s delay to resume rotation quickly
  }

  private startAutoRotate(): void {
    cancelAnimationFrame(this.animationId);
    const step = () => {
      if (this.isSnapping) {
        const diff = this.snapTarget - this.currentAngle;
        if (Math.abs(diff) < 0.1) {
          this.currentAngle = this.snapTarget;
          this.isSnapping = false;
        } else {
          this.currentAngle += diff * 0.1;
        }
        this.applyRotation();
      } else if (this.expandedIndex === null && !this.isDragging && !this.isScrolling && Math.abs(this.velocity) < 0.05) {
        this.currentAngle += 0.15;
        this.applyRotation();
      }
      this.animationId = requestAnimationFrame(step);
    };
    this.animationId = requestAnimationFrame(step);
  }
}
