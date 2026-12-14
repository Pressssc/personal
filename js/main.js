
console.log("Portafolio JS v0.1 cargado");

const nombre = "Mateo Cárdenas";
const rol = "Desarrollador web en formación";
const ciudad = "Medellín";
let aniosPractica = 0.5;
let disponible = true;
const correo = "correacardenasmateo7@gmail.com";
const github = "https://github.com/Pressssc";
const frase = "Siempre hay algo nuevo por aprender";
let sitioWeb = null;

console.table({
    nombre: typeof nombre,
    rol: typeof rol,
    ciudad: typeof ciudad,
    aniosPractica: typeof aniosPractica,
    disponible: typeof disponible,
    correo: typeof correo,
    github: typeof github,
    frase: typeof frase,
    sitioWeb: typeof sitioWeb
});

console.log(`
PERFIL PROFESIONAL

Nombre: ${nombre}
Rol: ${rol}
Ciudad: ${ciudad}
Años de práctica: ${aniosPractica}
Disponible: ${disponible}
Correo: ${correo}
GitHub: ${github}
Frase: ${frase}
Sitio web: ${sitioWeb}
`);
