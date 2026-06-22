import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoogleMapsModule, MapInfoWindow, MapMarker } from '@angular/google-maps';
import { PuntoService } from '../../services/punto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mapa-visitas',
  standalone: true,
  imports: [CommonModule, GoogleMapsModule],
  templateUrl: './mapa-visitas.html',
  styleUrl: './mapa-visitas.css'
})
export class MapaVisitasComponent implements OnInit {
  @ViewChild(MapInfoWindow) infoWindow!: MapInfoWindow;

  // Ubicación por defecto en Santiago si no hay GPS activo
  center: google.maps.LatLngLiteral = { lat: -33.4489, lng: -70.6693 };
  zoom = 14;
  
  mapOptions: google.maps.MapOptions = {
    disableDefaultUI: false,
    mapTypeControl: false,
    fullscreenControl: false
  };

  puntos: any[] = [];
  puntoSeleccionado: any = null;

  constructor(private puntoService: PuntoService, private router: Router) {}

  ngOnInit(): void {
    this.obtenerUbicacionActual();
    this.cargarPuntosDeVenta();
  }

  obtenerUbicacionActual(): void {
    if (typeof window !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.center = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
        },
        (error) => {
          console.warn('GPS denegado o inaccesible, usando Santiago por defecto.');
        }
      );
    }
  }

  cargarPuntosDeVenta(): void {
    this.puntoService.getPuntos().subscribe({
      next: (data: any[]) => {
        this.puntos = data.map(p => ({
          ...p,
          posicion: { lat: parseFloat(p.latitud), lng: parseFloat(p.longitud) }
        }));
      },
      error: (err: any) => console.error('Error al traer puntos desde Django:', err)
    });
  }

  abrirDetalles(marker: MapMarker, punto: any): void {
    this.puntoSeleccionado = punto;
    this.infoWindow.open(marker);
  }

  irARegistrarVisita(puntoId: number): void {
  this.router.navigate(['/registrar-visita', puntoId]);
}
}