import { heroes } from "./datos.js"
console.log('inicio')
console.table(heroes)
const valores = heroes.map( e => e.race < 2000000)//esta forma devuelve true(si cumple con la condicion) o false

const valores2 = heroes.filter((e)=>{
   
        const documento = document.querySelector('#posts')
        const html = (documento.innerHTML += `
                                                
                    <div class='col-12 col-md-5 col-lg-4 mb-2 d-flex justify-content-center'>                       
                    <div class="card" style="width: 18rem;">                                   
                                <img src="${e.image}" class="img-thumbnail" alt="..." style="width:100%;aspect-ratio:1/1; object-fit:contain;">
                                <div class="card-body d-flex flex-column mb-3 ">
                                    <h5 class="card-title">${e.name}</h5>
                                    <p class="card-text">${e.affiliation}</p>
                                    <a id="${e.id}" name="${e.name}" href="#" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasScrolling" aria-controls="offcanvasScrolling">Ver Detalles</a>
                                </div>
                                
                    </div>
                    </div>
                    `
            );//esto agrega al html los elementos obtenidos
        return html
    
    
    
    
})

const doc = document.querySelectorAll('.btn-secondary')
doc.forEach((e)=>{
    e.addEventListener("click",(ev)=>{
        const renderizar = document.querySelector('#offcanvasScrolling')
        const obtenerPersonaje = heroes.filter((element)=>{
            if(e.name === element.name){
               
                // console.log("Ese dato existe")
                const docHtml = (renderizar.innerHTML =`

                    <div class="offcanvas-header">
                        <h5 class="offcanvas-title" id="offcanvasScrollingLabel">${element.name}</h5>
                        
                        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                    </div>
                    <div class="offcanvas-body">
                        <img src="${element.image}" class="img-thumbnail" alt="..." style="width:100%;aspect-ratio:1/1; object-fit:contain;">
                        <p>Descripción del Personaje: ${element.description}</p>
                        <p>Raza del Personaje: ${element.race}</p>
                        <p>Ki del Personaje: ${element.ki}</p>
                    </div>
                
                `)
                return docHtml 
            }
            
        })
        
    })
})

// console.table(heroes)
// const identificador = prompt('Ingrese el nombre del personaje que quieres consultar')
// console.log('valor a buscar: ',identificador)
// const valores3 = heroes.findIndex(e => e.name === identificador)
// console.log('Objeto encontrado en la posición: ',valores3)

// const actualizarPerson = heroes.map(items => ({...items}))
// console.log('Imprimimos array antes de la manipulación')
// console.table(actualizarPerson)
// console.log('*****************************************************************')
// if(valores3 === -1){
//     alert("El personaje no existe")
// }else{

    
//     console.log(actualizarPerson)//¿Porque aqui me imprime la copia del array modificada?
//     console.log('aqui abajo se imprime el valor de la copia del array')
//     console.table(actualizarPerson)
//     console.log('*****************************************************************')
//     console.log('antes de actualizar')
//     console.table(heroes)
//     console.log('*****************************************************************')
//     actualizarPerson[valores3].ki = 100000000
//     console.log('despues de actualizar')
//     console.table(actualizarPerson)
//     console.log('*****************************************************************')
//     console.log('aqui abajo se imprime el valor de heroes')
//     console.table(heroes)
//     console.log('*****************************************************************')
//     const encontrado = actualizarPerson.filter((e,indice)=>{
//     if (indice === valores3){
        
//         const documento = document.querySelector("#posts")
//         const html = (documento.innerHTML += `
//             <div class="card" style="width: 18rem;">
//                 <img src="${e.image}" class="card-img-top" alt="..." style="width:100%;aspect-ratio:1/1; object-fit:contain;">
//                 <div class="card-body">
//                     <p class="card-text">Nombre: ${e.name}</p>
//                     <p class="card-text">Descripción: ${e.description}</p>
//                     <p class="card-text">ki: ${e.ki}</p>
//                 </div>
//             </div>
        
        
//         `);
//         return html
//     }

// })

// }

// console.table(heroes)
    

// valores2.forEach(e => e)























// const url = 'https://jsonplaceholder.typicode.com/users'

// fetch(url)
//     .then((respuesta)=>respuesta.json())
//     .then((data)=>{
//         data.forEach((datos)=>{
//             const {id,name,username,address:{street,city}} = datos
//             if (id ===10){
//                 console.log(`el id es ${id} usuario: ${username} y el nombre es: ${name} vive en ${city} ${street}` )
//             }
//         }) 
//     })
//     .then((data)=>{
//         console.log(data)
//     })





