class Alumno {
constructor(nombre, edad, carrera) {
this.nombre = nombre;
this.edad = edad;
this.carrera = carrera;
}

mostrarInfo() {
console.log(Nombre: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera});
}
}

// TEST
// const alumno1 = new Alumno("María", 22, "Ingeniería en Informática");
// alumno1.mostrarInfo();

class BandaMusical {
constructor(nombre, genero, integrantes, discos) {
this.nombre = nombre;
this.genero = genero;
this.integrantes = integrantes;
this.discos = discos;
}

mostrarInfo() {
console.log(Banda: ${this.nombre} | Género: ${this.genero} | Integrantes: ${this.integrantes});
}

listarDiscos() {
console.log("Discos publicados:");

for (let i = 0; i < this.discos.length; i++) {
  console.log(this.discos[i]);
}

}
}

// Banda favorita
const miBandaFavorita = new BandaMusical(
"Los Bunkers",
"Rock",
5,
["La Culpa", "Vida de Perros", "Barrio Estación"]
);

// TEST
// miBandaFavorita.mostrarInfo();
// miBandaFavorita.listarDiscos();

class Perro {
constructor(nombre, raza, edad) {
this.nombre = nombre;
this.raza = raza;
this.edad = edad;
}

mostrarInfo() {
console.log(Nombre: ${this.nombre}, Raza: ${this.raza}, Edad: ${this.edad} años);
}

ladrar() {
console.log(¡Guau guau! Soy ${this.nombre});
}
}

// Perro Lipigas
const perroFamoso = new Perro(
"Perro Lipigas",
"Mestizo",
10
);

// TEST
// perroFamoso.mostrarInfo();
// perroFamoso.ladrar();

// --------------------- DESAFIO ------------------

class Festival {
constructor(nombre, metaAlimentoKg) {
this.nombre = nombre;
this.metaAlimentoKg = metaAlimentoKg;
this.bandasInvitadas = [];
this.asistentes = [];
this.alimentoRecolectado = 0;
}

// Invitar bandas
invitarBanda(banda) {
this.bandasInvitadas.push(banda);
}

// Registrar asistentes
registrarAsistente(alumno) {
this.asistentes.push(alumno);
this.alimentoRecolectado += 2;
}

// Verificar meta
verificarMeta() {
console.log(--- Balance del ${this.nombre} ---);
console.log(Total recolectado: ${this.alimentoRecolectado}kg de una meta de ${this.metaAlimentoKg}kg.);

if (this.alimentoRecolectado >= this.metaAlimentoKg) {
  console.log("¡Meta cumplida!");
} else {
  let faltante = this.metaAlimentoKg - this.alimentoRecolectado;
  console.log(`Faltaron ${faltante}kg para cumplir la meta.`);
}

}
}

// ==========================================
// 🧪 AREA DE PRUEBAS
// ==========================================

const alumno1 = new Alumno("Bernardo", 25, "Contador");
const alumno2 = new Alumno("Marjorie", 33, "Psicología");

const miBanda = new BandaMusical(
"Los Prisioneros",
"Rock",
3,
["La voz de los '80", "Pateando piedras"]
);

const festivalCanino = new Festival("DogRock 2026", 4);

festivalCanino.invitarBanda(miBanda);
festivalCanino.registrarAsistente(alumno1);
festivalCanino.registrarAsistente(alumno2);

festivalCanino.verificarMeta();