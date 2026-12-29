import { FiguraGeometrica } from './figura-geometrica';

export class Circulo extends FiguraGeometrica {
  constructor(public radio: number) {
    super();
  }

  override calcularPerimetro(): number {
    return 2 * 3.1416 * this.radio;
  }
}