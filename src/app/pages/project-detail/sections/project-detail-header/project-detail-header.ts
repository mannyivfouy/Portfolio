import { Component, input } from '@angular/core';
import { ArrowLeft, ExternalLink, Github, LucideAngularModule } from 'lucide-angular';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { RouterLink } from '@angular/router';
import { ProjectStatus } from '../../../../core/models/project-detail.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-detail-header',
  imports: [LucideAngularModule, ScrollRevealDirective, RouterLink, CommonModule],
  templateUrl: './project-detail-header.html',
  styleUrl: './project-detail-header.css',
})
export class ProjectDetailHeader {
  title = input.required<string>();
  overview = input.required<string>();
  frontendUrl = input<string>();
  backendUrl = input<string>();
  liveUrl = input<string>();
  status = input<ProjectStatus>()

  readonly ArrowLeft = ArrowLeft;
  readonly Github = Github
  readonly ExternalLink = ExternalLink
}
