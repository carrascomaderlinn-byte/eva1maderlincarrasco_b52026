import { FiguraGeometrica } from './figura-geometrica';

export class Triangulo extends FiguraGeometrica {
  constructor(public ladoA: number, public ladoB: number, public ladoC: number) {
    super();
  }

  override calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}
