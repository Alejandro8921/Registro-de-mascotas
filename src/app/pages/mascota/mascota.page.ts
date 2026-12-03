import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonInput, IonSelect, IonSelectOption, IonButton, IonText
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: './mascota.page.html',
  styleUrls: ['./mascota.page.scss'],
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
    IonInput, IonSelect, IonSelectOption, IonButton, IonText
  ]
})
export class MascotaPage {
  formulario: FormGroup;
  registros: any[] = [];

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      tipo: ['', Validators.required],
      edad: [null, [Validators.required, Validators.min(1)]],
      propietario: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  invalido(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!control && control.invalid && control.touched;
  }

  registrar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    console.log('Mascota registrada:', this.formulario.value);
    this.registros.push(this.formulario.value);
    this.formulario.reset();
  }
} 