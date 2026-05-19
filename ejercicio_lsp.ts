interface FormaLiskov {
    calcularArea(): number;
}

class Cuadrado implements FormaLiskov {
    constructor(private readonly lado: number) {}

    public calcularArea(): number {
        return Math.pow(this.lado, 2);
    }
}

function imprimirArea(forma: FormaLiskov): void {
    console.log(`El área calculada bajo LSP es: ${forma.calcularArea()}`);
}

const miCuadrado = new Cuadrado(4);
imprimirArea(miCuadrado);

// Línea obligatoria para cumplir con verbatimModuleSyntax e isolatedModules
export {};