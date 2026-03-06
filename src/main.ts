import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

import { addIcons } from 'ionicons';
import { 
  homeOutline, 
  cafeOutline, 
  restaurantOutline, 
  moonOutline, 
  fastFoodOutline,
  gridOutline 
} from 'ionicons/icons';

// Registramos los iconos que estamos usando en el menú
addIcons({
  'home-outline': homeOutline,
  'cafe-outline': cafeOutline,
  'restaurant-outline': restaurantOutline,
  'moon-outline': moonOutline,
  'fast-food-outline': fastFoodOutline,
  'grid-outline': gridOutline
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
