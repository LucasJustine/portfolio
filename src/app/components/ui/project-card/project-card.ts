import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Project, projectText } from '../../../models/project.model';
import { CardComponent } from '../card/card';
import { TechStackComponent } from '../tech-stack/tech-stack';

@Component({
    selector: 'app-project-card',
    imports: [RouterLink, TranslatePipe, CardComponent, TechStackComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <app-card
      class="transition-[background-color,transform] duration-150 ease-out hover:bg-panel-hover active:scale-[.99] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary">
      <div class="flex h-full flex-col">
        <div class="flex flex-1 flex-col gap-3">
          <div class="flex items-baseline justify-between gap-3">
            <h2 class="text-[clamp(1.2rem,2.4vw,1.5rem)] leading-[1.1] font-bold tracking-tight">
              @if (link(); as href) {
                <a [routerLink]="href" [queryParams]="{ p: project().id }"
                  class="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none">
                  {{ projectText(project(), 'title') | translate }}
                </a>
              } @else {
                <button type="button" (click)="opened.emit(project())"
                  class="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none">
                  {{ projectText(project(), 'title') | translate }}
                </button>
              }
            </h2>
            @if (project().date) {
              <time class="shrink-0 text-xs font-medium text-muted" [attr.datetime]="project().date">{{ project().date!.slice(0, 4) }}</time>
            }
          </div>
          <p class="flex-1 text-[15px] text-muted line-clamp-3">
            {{ projectText(project(), 'details') | translate }}
          </p>
          <app-tech-stack class="pt-1" [techs]="project().stack" />
        </div>
      </div>
    </app-card>
  `,
    styles: ':host { display: block; }',
})
export class ProjectCardComponent {
    protected readonly projectText = projectText;

    readonly project = input.required<Project>();
    readonly link = input<string | null>(null);
    readonly opened = output<Project>();
}
