import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { FooterComponent } from './components/footer/footer';
import { LocalService } from './services/local.service';

@Component({
    imports: [HeaderComponent, FooterComponent, RouterOutlet],
    selector: 'app-root',
    templateUrl: './app.html'
})
export class App {
    protected readonly localService = inject(LocalService);
}
