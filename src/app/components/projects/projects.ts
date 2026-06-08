import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { PROJECTS, Project } from '../../data/projects';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  animations: [
    trigger('staggerCards', [
      transition(':enter', [
        query('.project-card', [
          style({ opacity: 0, transform: 'translateY(40px)' }),
          stagger('120ms', [
            animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class Projects {
  projects: Project[] = PROJECTS;
}