import { Component, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { PROJECTS } from '../../data/project.data';
import { Project, projectText } from '../../models/project.model';
import { ButtonComponent } from '../../components/ui/button/button';
import { ProjectCardComponent } from '../../components/ui/project-card/project-card';
import { CarouselComponent } from '../../components/ui/carousel/carousel';
import { ModalComponent } from '../../components/ui/modal/modal';
import { TechIconComponent } from '../../components/ui/tech-icon/tech-icon';

@Component({
    selector: 'app-projects',
    imports: [TranslatePipe, ButtonComponent, ProjectCardComponent, CarouselComponent, ModalComponent, TechIconComponent],
    templateUrl: './projects.html',
    styles: ':host { display: block; }',
})
export class ProjectsComponent {
    protected readonly projectText = projectText;
    protected readonly projects = PROJECTS;

    protected readonly selected = signal<Project | null>(null);
    protected readonly modalOpen = signal(false);

    private readonly router = inject(Router);
    private readonly route = inject(ActivatedRoute);
    private readonly queryParams = toSignal(this.route.queryParamMap);

    constructor() {
        effect(() => {
            const id = this.queryParams()?.get('p');
            const project = id ? this.projects.find((p) => p.id === id) : undefined;
            if (project) this.open(project);
        });

        effect(() => {
            if (!this.modalOpen() && untracked(() => this.queryParams()?.has('p'))) {
                this.router.navigate([], { relativeTo: this.route, queryParams: { p: null }, queryParamsHandling: 'merge', replaceUrl: true });
            }
        });
    }

    protected year(date: string): string {
        return date.slice(0, 4);
    }

    protected open(project: Project): void {
        this.selected.set(project);
        this.modalOpen.set(true);
    }
}
