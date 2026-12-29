// Clase abstracta: no se puede crear con new FiguraGeometrica()
export abstract class FiguraGeometrica {
  // Cada figura hija ESTÁ OBLIGADA a hacer su propio cálculo
  abstract calcularPerimetro(): number;
}

