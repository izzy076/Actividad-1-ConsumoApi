// document.addEventListener('DOMContentLoaded', () => {
//   const listaInformacion = document.getElementById('datos');
//   const listaPersonaje = document.getElementById('informacion'); 
// }
// );

const cargarInformacion = async () => {

  try {
    const respuesta = await fetch("../json/persona.json");
    const persona = await respuesta.json();
    console.log("persona obtenida", persona);
    mostrarInfo(persona);
  } catch (error) {
    console.error("Hubo un error inesperado: ", error);
    alert("Hubo un error inesperado, intente más tarde");
  }
}

const cargarPersonaje = async () => {
  try {
    const respuesta = await fetch("https://www.demonslayer-api.com/api/v1/characters?page=1");
    const data = await respuesta.json();
    console.log(respuesta);
    let personajes = data.content;
    const respuesta2 = await fetch("https://www.demonslayer-api.com/api/v1/characters?page=2");
    const data2 = await respuesta2.json();
    personajes = personajes.concat(data2.content);
    const respuesta3 = await fetch("https://www.demonslayer-api.com/api/v1/characters?page=3");
    const data3 = await respuesta3.json();
    personajes = personajes.concat(data3.content);
    console.log("personajes obtenidos", personajes)
    
    mostrarPersonajes(personajes);

  } catch (error) {
    console.error("Hubo un error inesperado: ", error);
    alert("Hubo un error inesperado, intente más tarde");
  }
}

const mostrarInfo = (persona) => {
  console.log("Vamos a construir un html")
  const contenedor = document.getElementById("informacion");

  contenedor.innerHTML = `
  <section class="card border-success" style="max-width: 18rem">  
        <h2 class="card-header border-success miNombre">${persona.nombre}</h2>
        <p class="miEdad">Edad: ${persona.edad}</p>
        <div class="card-body">
          <h5 class="card-title">Hobbies</h5>
          <li class="list-group-item">${persona.hobbies[0]}</li>
          <li class="list-group-item">${persona.hobbies[1]}</li>
          <li class="list-group-item">${persona.hobbies[2]}</li>
          </div>
        <div class="card-footer border-success">Copyright © 2025 Isabella Niño Becerra</div>
        </section>
        `
}

const mostrarPersonajes = (personajes) => {
  console.log("Vamos a construir un html");
  console.log("Vamos a mostrar personajes de Demon Slayer");

  const contenedor = document.getElementById("informacion");
contenedor.innerHTML = '';
  personajes.forEach((anime) => {
    contenedor.innerHTML += `
    <section class="card" style="width: 18rem" >  
    <div class="card">
        <img src="${anime.img}" class="imagenPersonaje" alt="personaje" />
        <div class="card-body">
          <h5 class="nombrePersonaje">${anime.name}</h5>
        </div>
        <ul class="datosPersonaje">
          <li class="list-group-item"><strong>Edad:</strong> ${anime.age ?? "Desconocida"}</li>
          <li class="list-group-item"><strong>GÃ©nero:</strong> ${anime.gender}</li>
          <li class="list-group-item"><strong>Raza:</strong> ${anime.race}</li>
        </ul>
      </div>
      </section>
    `;
  });
};



// .then(response => response.json())
// .then(data => console.log(data))
// // .catch(error => console.error(error));

// const cargarApi = async () => {
//     try {
//         const respuesta = await fetch("https://ghibliapi.vercel.app/films");
//         const peliculas = await respuesta.json();
//         console.log("peliculas obtenidas", peliculas)
//     } catch (error) {
//         console.error("Hubo un error inesperado: ", error);
//         alert("Hubo un error inesperado, intente más tarde");
//     }
// }