interface FormaOCP {
    calcularArea(): number;
}

class Circulo implements FormaOCP {
    constructor(private readonly radio: number) {}

    public calcularArea(): number {
        return Math.PI * Math.pow(this.radio, 2);
    }
}

class Rectangulo implements FormaOCP {
    constructor(
        private readonly ancho: number,
        private readonly alto: number
    ) {}

    public calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class CalculadoraArea {
    public calcularAreaTotal(formas: FormaOCP[]): number {
        return formas.reduce((total, forma) => total + forma.calcularArea(), 0);
    }
}

const calculadora = new CalculadoraArea();
const formas: FormaOCP[] = [new Circulo(5), new Rectangulo(4, 6)];
console.log(`Área total OCP: ${calculadora.calcularAreaTotal(formas).toFixed(2)}`);

// Línea obligatoria para cumplir con verbatimModuleSyntax e isolatedModules
export {};