import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-reserva',
  templateUrl: './reserva.page.html',
  styleUrls: ['./reserva.page.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonicModule]
})
export class ReservaPage implements OnInit {

  formulario!: FormGroup;
  fechaMinima: string = '';

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    const hoy = new Date();
    this.fechaMinima = hoy.toISOString().split('T')[0];
    this.formulario = this.fb.group({
      nombre: ['', [Validators.required]],
      fechaIngreso: ['', [Validators.required, this.validarFecha(this.fechaMinima)]],
      noches: ['', [Validators.required, Validators.min(1)]],
      habitacion: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]]
    });
  }

  validarFecha(fechaMin: string) {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const seleccionada = new Date(control.value);
      const minima = new Date(fechaMin);
      return seleccionada >= minima ? null : { fechaInvalida: true };
    };
  }

  reservar() {
    if (this.formulario.valid) {
      const datos = this.formulario.value;
      console.log('===== RESERVA DE HOTEL =====');
      console.log('Nombre:', datos.nombre);
      console.log('Fecha:', datos.fechaIngreso);
      console.log('Noches:', datos.noches);
      console.log('Habitacion:', datos.habitacion);
      console.log('============================');
    }
  }

  get nombre() { return this.formulario.get('nombre'); }
  get fechaIngreso() { return this.formulario.get('fechaIngreso'); }
  get noches() { return this.formulario.get('noches'); }
  get habitacion() { return this.formulario.get('habitacion'); }
}