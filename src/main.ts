import { bootstrapApplication } from '@angular/platform-browser';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { MascotaPage } from './app/pages/mascota/mascota.page';

bootstrapApplication(MascotaPage, {
  providers: [provideIonicAngular()]
}).catch(err => console.error(err));
