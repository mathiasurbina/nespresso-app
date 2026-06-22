import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PuntoService } from '../../services/punto';

@Component({
  selector: 'app-formulario-visita',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // Importante para que funcionen los formularios
  templateUrl: './formulario-visita.html',
  styleUrl: './formulario-visita.css'
})
export class FormularioVisitaComponent implements OnInit {
  visitaForm!: FormGroup;
  puntosDeVenta: any[] = [];
  enviando = false;
  exito = false;

  constructor(
    private fb: FormBuilder,
    private puntoService: PuntoService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.cargarPuntos();
  }

  initForm(): void {
    this.visitaForm = this.fb.group({
      punto_id: ['', Validators.required],
      limpieza_ok: [true],
      lanzas_vapor_ok: [true],
      requiere_descaling: [false],
      observaciones: ['', [Validators.maxLength(500)]]
    });
  }

  cargarPuntos(): void {
    this.puntoService.getPuntos().subscribe({
      next: (data: any[]) => this.puntosDeVenta = data,
      error: (err: any) => console.error('Error cargando puntos para el formulario:', err)
    });
  }

  guardarVisita(): void {
    if (this.visitaForm.invalid) return;

    this.enviando = true;
    this.puntoService.registrarVisita(this.visitaForm.value).subscribe({
      next: (res: any) => {
        this.enviando = false;
        this.exito = true;
        // Reiniciamos el formulario a sus valores por defecto
        this.visitaForm.reset({ limpieza_ok: true, lanzas_vapor_ok: true, requiere_descaling: false });
        setTimeout(() => this.exito = false, 3000); // El mensaje de éxito desaparece en 3 segundos
      },
      error: (err: any) => {
        console.error('Error al guardar la visita en Django:', err);
        this.enviando = false;
      }
    });
  }
}