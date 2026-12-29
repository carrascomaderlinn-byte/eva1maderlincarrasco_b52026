import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton } from '@ionic/angular';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton],
})
export class CirculoComponent {
  radio: number | null = null;
  resultado: string = '';

  calcularPerimetro() {
    if (this.radio) {
      const perimetro = 2 * 3.1416 * this.radio;
      this.resultado = `El perímetro es ${perimetro.toFixed(2)} cm`;
    }
  }
}
