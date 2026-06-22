import { Routes } from '@angular/router';
import { MapaVisitasComponent } from './components/mapa-visitas/mapa-visitas';
import { FormularioVisitaComponent } from './components/formulario-visita/formulario-visita';

export const routes: Routes = [
  // Ruta principal: Carga el mapa con la geolocalización
  { path: '', component: MapaVisitasComponent },
  
  // Ruta del formulario: Acepta un parámetro opcional con el ID del punto de venta
  { path: 'registrar-visita/:id', component: FormularioVisitaComponent },
  
  // Comodín por si escriben una URL inválida, redirige al mapa
  { path: '**', redirectTo: '' }
];