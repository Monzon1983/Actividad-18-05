class Usuario {
    constructor(
        public readonly nombre: string,
        public readonly email: string
    ) {}
}

class EmailValidator {
    public isValid(email: string): boolean {
        return email.includes("@");
    }
}

class UsuarioRepositorio {
    public guardar(usuario: Usuario): void {
        console.log(`Guardando ${usuario.nombre} en la base de datos.`);
    }
}

class EmailService {
    public enviarEmail(usuario: Usuario, mensaje: string): void {
        console.log(`Enviando email a ${usuario.email}: ${mensaje}`);
    }
}

const validador = new EmailValidator();
const emailCandidato = "mauro@santander.com";

if (validador.isValid(emailCandidato)) {
    const usuario = new Usuario("Mauro Monzon", emailCandidato);
    const repo = new UsuarioRepositorio();
    const mailer = new EmailService();

    repo.guardar(usuario);
    mailer.enviarEmail(usuario, "¡Código SRP funcionando!");
}

// Línea obligatoria para cumplir con verbatimModuleSyntax e isolatedModules
export {};