/* Creado por alumno: Néstor Santiago Oliva Gómez
   DNI: 44.845.674 */

const prompt = require('prompt-sync')({sigint: true}); // "sigint" en true permite interrumpir la entrada apretando Ctrl+C
const dayjs = require("dayjs"); // Librería para manejar fechas

let errorMessage = ""; // Si se produjo algún error, aqui se guarda el mensaje del error a mostrar

// Diccionario con los mensajes de error
const errorMessages = {
    1: "\nERROR: ¡Por favor, ingrese un número válido entre 1 y 4!.\n",
    2: "\nERROR: No hay tareas disponibles para mostrar.\n",
    3: "\nERROR: La tarea que intentas ver no existe.\n",
    4: "\nERROR: No existe ninguna tarea con ese estado.\n",
    5: "\nERROR: No se encontró ninguna tarea que contenga ese título.\n",
    6: "\nERROR: El formato de fecha es incorrecto, sólo se acepta DD/MM/YYYY.\n"
}

// Array para guardar las tareas
const tasks = [];

// Función para verificar si es un número
const isNumber = (value) => {
    const num = Number(value); // Intenta convertir el valor a número
    return Number.isInteger(num); // Devuelve true si es un número entero, false si no lo es
}

// Función para verificar formato de fecha
const isValidDate = (dateStr) => {
    // Verificar formato exacto DD/MM/YYYY
    return dayjs(dateStr, "DD/MM/YYYY", true).isValid();
}

const showError = (message) => {
    if (message !== "")
    {
        console.log("--------------------------------------------------" + message + "--------------------------------------------------");
    }
}

const getDifficulty = (difficulty) => {
    switch(difficulty)
    {
        case 1:
            return "★☆☆";
        case 2:
            return "★★☆";
        case 3:
            return "★★★";
        default:
            return "ERROR";
    }
}

const getStatus = (status) => {
    switch(status.toUpperCase())
    {
        case 'P':
            return "Pendiente";
        case 'E':
            return "En curso";
        case 'T':
            return "Terminada";
        case 'C':
            return "Cancelada";
        default:
            return "ERROR";
    }
}

const showTask = (index) => {
    const task = tasks[index - 1];
    const difficulty = getDifficulty(Number(task.difficulty));
    const status = getStatus(task.status);

    console.log("Esta es la tarea que elegiste:\n");
    console.log(`  ${task.title}\n`);
    console.log(`  ${task.description}\n`);
    console.log(`  Estado: ${status}`);
    console.log(`  Dificultad: ${difficulty}`);
    console.log(`  Vencimiento: ${task.expiration}`);
    console.log(`  Creación: ${task.creation}\n`);

    console.log("Si deseas editarla, presiona E, o presiona 0 (cero) para volver.");
    const menu = prompt("> ");

    if (!isNumber(menu))
    {
        if (menu.toUpperCase() === 'E')
        {
            console.clear(); // Limpiar consola
            console.log(`Estás editando la tarea ${task.title}.\n`);
            console.log("- Si deseas mantener los valores de un atributo, simplemente déjalo en blanco.");
            console.log("- Si deseas dejar en blanco un atributo, escribe un espacio.\n\n");

            const description = prompt("1. Ingresa la descripción: ");
            const status = prompt("2. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ");
            const difficulty = prompt("3. Dificultad ([1] / [2] / [3]):");
            const expiration = prompt("4. Vencimiento: ");

            // Si el formato de la fecha no cumple con la condición DD/MM/YYYY no se modificará la tarea.
            if (!isValidDate(expiration))
            {
                errorMessage = errorMessages[6];
                showMainMenu();
                return;
            }

            task.description = description
            task.status = status
            task.difficulty = difficulty
            task.expiration = expiration

            console.log("\n¡Datos guardados!\n");
            prompt("Presiona ENTER para continuar...");

            errorMessage = "";
            showMainMenu();
        }
        else
        {
            errorMessage = errorMessages[1];
            showMainMenu();
        }
        return;
    }
    const menuParsed = Number(menu); // Número de opción del menú parseado a entero

    if (menuParsed === 0) // Volver al menú principal
    {
        errorMessage = "";
        showMainMenu();
    }
}

const showTasks = () => {
    if (tasks.length === 0)
    {
        errorMessage = errorMessages[2];
        showMainMenu();
        return;
    }
    console.clear(); // Limpiar consola

    console.log("¿Qué tarea deseas ver?\n");
    console.log("[1] Todas");
    console.log("[2] Pendientes");
    console.log("[3] En curso");
    console.log("[4] Terminadas");
    console.log("[5] Canceladas");
    console.log("[0] Volver\n");
    const menu = prompt("> ");

    if (!isNumber(menu))
    {
        errorMessage = errorMessages[1];
        showMainMenu();
        return;
    }
    const menuParsed = Number(menu); // Número de opción del menú parseado a entero
    
    console.clear(); // Limpiar consola
    console.log(`Estas son todas tus tareas ${menuParsed === 2 ? "pendientes" : menuParsed === 3 ? "en curso" : menuParsed === 4 ? "terminadas" : ""}:\n`);
    
    let filtered = [];
    switch(menuParsed)
    {
        case 1: filtered = tasks; break;
        case 2: filtered = tasks.filter(t => t.status.toUpperCase() === 'P'); break;
        case 3: filtered = tasks.filter(t => t.status.toUpperCase() === 'E'); break;
        case 4: filtered = tasks.filter(t => t.status.toUpperCase() === 'T'); break;
        case 5: filtered = tasks.filter(t => t.status.toUpperCase() === 'C'); break;
        case 0: break;
    }

    // Volver al menú principal en caso de que no se haya encontrado una tarea filtrada
    if (menuParsed === 0) // Volver al menú principal
    {
        errorMessage = "";
        showMainMenu();
        return;
    }
    else if (filtered.length === 0 && menuParsed !== 1)
    {
        errorMessage = errorMessages[4];
        showMainMenu();
        return;
    }

    // Mostrar las tareas filtradas
    filtered.forEach((task, i) => {
        console.log(` [${i + 1}] ${task.title}`);
    });

    console.log("\n¿Deseas ver los detalles de alguna?");
    console.log("Introduce el número para verla o 0 (cero) para volver.");
    const task = prompt("> ");

    if (!isNumber(task))
    {
        errorMessage = errorMessages[3];
        showMainMenu();
        return;
    }
    const taskParsed = Number(task);

    if (taskParsed === 0) // Volver al menú principal
    {
        errorMessage = "";
        showMainMenu();
        return;
    }
    if (taskParsed < 1 || taskParsed > filtered.length) // Se ingresó una tarea que no existe
    {
        errorMessage = errorMessages[3];
        showMainMenu();
        return;
    }
    errorMessage = "";
    console.clear(); // Limpiar consola
    showTask(taskParsed); // Mostrar detalles de la tarea
}

const searchTask = () => {
    if (tasks.length === 0)
    {
        errorMessage = errorMessages[2];
        showMainMenu();
        return;
    }
    console.clear(); // Limpiar consola
    console.log("Introduce el título de una Tarea para buscarla:");
    const title = prompt("> ");
    let matches = tasks.filter(t => t.title.toLowerCase().includes(title.toLowerCase()));
    
    // No se encontró ninguna tarea con el título deseado
    if (matches.length === 0)
    {
        errorMessage = errorMessages[5];
        showMainMenu();
        return;
    }

    console.log("\nEstas son las tareas relacionadas:\n");
    matches.forEach((t, i) => {
        console.log(` [${i + 1}] ${t.title}`);
    });

    console.log("\n¿Deseas ver los detalles de alguna?");
    console.log("Introduce el número para verla o 0 (cero) para volver.");
    const task = prompt("> ");

    if (!isNumber(task))
    {
        errorMessage = errorMessages[3];
        showMainMenu();
        return;
    }
    const taskParsed = Number(task);

    if (taskParsed === 0) // Volver al menú principal
    {
        errorMessage = "";
        showMainMenu();
        return;
    }
    if (taskParsed < 1 || taskParsed > matches.length) // Se ingresó una tarea que no existe
    {
        errorMessage = errorMessages[3];
        showMainMenu();
        return;
    }
    errorMessage = "";
    console.clear(); // Limpiar consola
    showTask(taskParsed); // Mostrar detalles de la tarea elegida
}

const createNewTask = () => {
    console.clear(); // Limpiar consola

    console.log("Estás creando una nueva tarea.\n");
    
    const title = prompt("1. Ingresa el título: ");
    const description = prompt("2. Ingresa la descripción: ");
    const status = prompt("3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ");
    const difficulty = prompt("4. Dificultad ([1] / [2] / [3]): ");
    const expiration = prompt("5. Vencimiento: ");

    const formatted = dayjs().format("DD/MM/YYYY"); // Cambiar formato de fecha a DD/MM/YYYY

    // Si el formato de la fecha no cumple con la condición DD/MM/YYYY no se creará la tarea.
    if (!isValidDate(expiration))
    {
        errorMessage = errorMessages[6];
        showMainMenu();
        return;
    }

    // Agregar datos de la nueva tarea al array como un objeto de Javascript
    tasks.push({
        title: title,
        description: description,
        status: status,
        difficulty: difficulty,
        expiration: expiration,
        creation: formatted,
        lastEdition: formatted
    });

    // Ordenar alfabéticamente después de cada inserción en orden ascendente (A-Z) por título
    tasks.sort((a, b) => a.title.localeCompare(b.title));

    console.log("\n¡Datos guardados!\n");
    prompt("Presiona ENTER para continuar...");

    showMainMenu();
}

const showMainMenu = () => {
    console.clear(); // Limpiar consola
    showError(errorMessage); // Mostrar mensaje de error

    console.log("¡Hola Santiago!\n");
    console.log("¿Qué deseas hacer?\n");
    console.log(" [1] Ver mis tareas.");
    console.log(" [2] Buscar una tarea.");
    console.log(" [3] Agregar una tarea.");
    console.log(" [4] Salir.\n");
    const menu = prompt("> "); // Pedir opción al usuario

    if (!isNumber(menu))
    {
        errorMessage = errorMessages[1];
        showMainMenu();
        return;
    }
    const menuParsed = Number(menu); // Número de opción del menú parseado a entero
    switch(menuParsed)
    {
        case 1:
        {
            errorMessage = "";
            showTasks();
            break;
        }
        case 2:
        {
            errorMessage = "";
            searchTask();
            break;
        }
        case 3:
        {
            errorMessage = "";
            createNewTask();
            break;
        }
        case 4:
        {
            break;
        }
        default:
        {
            errorMessage = errorMessages[1];
            showMainMenu();
            break;
        }
    }
}

// Mostrar menú principal
showMainMenu();