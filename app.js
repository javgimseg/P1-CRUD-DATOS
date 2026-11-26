const prompt = require('prompt-sync')()

let peliculas = [
    {
        id: 1,
        titulo: 'Interstellar',
        genero: 'Ciencia ficción',
        valoracion: 10,
        vista: true,
        fecha: '2024-01-12'
    },
    {
        id: 2,
        titulo: 'El Padrino',
        genero: 'Drama',
        valoracion: 9,
        vista: true,
        fecha: '2024-03-05'
    },
    {
        id: 3,
        titulo: 'Oppenheimer',
        genero: 'Drama',
        valoracion: 8,
        vista: false,
        fecha: '2024-06-20'
    },
    {
        id: 4,
        titulo: 'Toy Story',
        genero: 'Animación',
        valoracion: 8,
        vista: true,
        fecha: '2023-11-02'
    },
    {
        id: 5,
        titulo: 'Dune',
        genero: 'Ciencia ficción',
        valoracion: 7,
        vista: false,
        fecha: '2025-02-14'
    }
]

function mostrarEntradas(lista) {
    if (lista.length === 0) {
        console.log('No hay películas que mostrar.')
        return
    }
    lista.forEach(p => {
        let estado = p.vista ? 'Vista' : 'Pendiente'
        console.log(`${p.id}. ${p.titulo} | ${p.genero} | ${p.valoracion}/10 | ${estado} | ${p.fecha}`)
    })
}

function crearEntrada(titulo, genero, valoracion, vista) {
    let nuevoId = peliculas.length > 0 ? Math.max(...peliculas.map(p => p.id)) + 1 : 1
    let nueva = {
        id: nuevoId,
        titulo: titulo,
        genero: genero,
        valoracion: valoracion,
        vista: vista,
        fecha: new Date().toISOString().slice(0, 10)
    }
    peliculas.push(nueva)
    return nueva
}

function buscarPorId(id) {
    return peliculas.find(p => p.id === id)
}

function buscarEntradas(texto) {
    let busqueda = texto.toLowerCase()
    return peliculas.filter(p => p.titulo.toLowerCase().includes(busqueda))
}

function filtrarPorGenero(genero) {
    return peliculas.filter(p => p.genero.toLowerCase() === genero.toLowerCase())
}

function filtrarPorEstado(vista) {
    return peliculas.filter(p => p.vista === vista)
}

function modificarEntrada(id, titulo, genero, valoracion, vista) {
    let pelicula = buscarPorId(id)
    if (!pelicula) return false
    if (titulo !== '') pelicula.titulo = titulo
    if (genero !== '') pelicula.genero = genero
    if (valoracion !== null) pelicula.valoracion = valoracion
    if (vista !== null) pelicula.vista = vista
    return true
}

function eliminarEntrada(id) {
    let indice = peliculas.findIndex(p => p.id === id)
    if (indice === -1) return false
    peliculas.splice(indice, 1)
    return true
}

function ordenarPorValoracion() {
    return [...peliculas].sort((a, b) => b.valoracion - a.valoracion)
}

function ordenarPorFecha() {
    return [...peliculas].sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
}

function ordenarPorId() {
    return [...peliculas].sort((a, b) => a.id - b.id)
}

function pedirValoracion(mensaje, permitirVacio) {
    while (true) {
        let texto = prompt(mensaje)
        if (texto === null) return null
        if (texto === '' && permitirVacio) return null
        let numero = Number(texto)
        if (!isNaN(numero) && numero >= 0 && numero <= 10 && texto !== '') return numero
        console.log('La valoración tiene que ser un número del 0 al 10.')
    }
}

function pedirVista(mensaje, permitirVacio) {
    while (true) {
        let texto = prompt(mensaje)
        if (texto === null) return null
        texto = texto.trim().toLowerCase()
        if (texto === '' && permitirVacio) return null
        if (texto === 's') return true
        if (texto === 'n') return false
        console.log('Responde s o n.')
    }
}

function iniciarMenu() {
    let opcion = ''

    while (opcion !== '0') {
        console.log('\n=== MI COLECCIÓN DE PELÍCULAS ===')
        console.log('1. Mostrar películas')
        console.log('2. Añadir película')
        console.log('3. Buscar por título')
        console.log('4. Filtrar por género')
        console.log('5. Filtrar por estado')
        console.log('6. Modificar película')
        console.log('7. Eliminar película')
        console.log('8. Ordenar por valoración')
        console.log('9. Ordenar por fecha')
        console.log('10. Ordenar por ID')
        console.log('0. Salir')

        opcion = prompt('\nElige una opción: ')
        if (opcion === null) opcion = '0'

        switch (opcion.trim()) {
            case '1':
                mostrarEntradas(peliculas)
                break

            case '2': {
                let titulo = prompt('Título: ')
                if (!titulo) {
                    console.log('El título es obligatorio.')
                    break
                }
                let genero = prompt('Género: ') || 'Sin género'
                let valoracion = pedirValoracion('Valoración (0-10): ', false)
                if (valoracion === null) break
                let vista = pedirVista('¿La has visto? (s/n): ', false)
                if (vista === null) break
                let nueva = crearEntrada(titulo, genero, valoracion, vista)
                console.log('Película añadida:')
                mostrarEntradas([nueva])
                break
            }

            case '3': {
                let texto = prompt('Texto a buscar: ') || ''
                mostrarEntradas(buscarEntradas(texto))
                break
            }

            case '4': {
                let generos = [...new Set(peliculas.map(p => p.genero))]
                console.log('Géneros: ' + generos.join(', '))
                let genero = prompt('Género: ') || ''
                mostrarEntradas(filtrarPorGenero(genero))
                break
            }

            case '5': {
                let vista = pedirVista('¿Mostrar vistas (s) o pendientes (n)? ', false)
                if (vista === null) break
                mostrarEntradas(filtrarPorEstado(vista))
                break
            }

            case '6': {
                let id = Number(prompt('ID de la película a modificar: '))
                let pelicula = buscarPorId(id)
                if (!pelicula) {
                    console.log('No existe ninguna película con ese ID.')
                    break
                }
                console.log('Deja el campo vacío para no cambiarlo.')
                let titulo = prompt(`Título (${pelicula.titulo}): `) || ''
                let genero = prompt(`Género (${pelicula.genero}): `) || ''
                let valoracion = pedirValoracion(`Valoración (${pelicula.valoracion}): `, true)
                let vista = pedirVista(`¿Vista? s/n (${pelicula.vista ? 's' : 'n'}): `, true)
                modificarEntrada(id, titulo, genero, valoracion, vista)
                console.log('Película modificada:')
                mostrarEntradas([pelicula])
                break
            }

            case '7': {
                let id = Number(prompt('ID de la película a eliminar: '))
                let pelicula = buscarPorId(id)
                if (!pelicula) {
                    console.log('No existe ninguna película con ese ID.')
                    break
                }
                let confirmar = pedirVista(`¿Seguro que quieres eliminar "${pelicula.titulo}"? (s/n): `, false)
                if (confirmar && eliminarEntrada(id)) {
                    console.log('Película eliminada.')
                }
                break
            }

            case '8':
                mostrarEntradas(ordenarPorValoracion())
                break

            case '9':
                mostrarEntradas(ordenarPorFecha())
                break

            case '10':
                mostrarEntradas(ordenarPorId())
                break

            case '0':
                console.log('¡Hasta luego!')
                break

            default:
                console.log('Opción no válida.')
        }
    }
}

iniciarMenu()
