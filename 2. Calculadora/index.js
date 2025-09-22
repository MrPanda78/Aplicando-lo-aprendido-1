/* Creado por alumno: Néstor Santiago Oliva Gómez
   DNI: 44.845.674 */

// "sigint" en true permite interrumpir la entrada apretando Ctrl+C
const prompt = require('prompt-sync')({sigint: true});

let result = 0; // guarda el resultado final a mostrar
let errorMessage = ""; // si se produjo algún error, aqui se guarda el mensaje del error a mostrar
let madeFirstOperation = false; // verificar si el usuario hizo su primer operación

// función para verificar si es un número
const isNumber = (value) => {
    /*
    si todo sale bien, devuelve "true"
    si falla, devuelve "false"
    */
    const num = Number(value);
    return Number.isInteger(num);
}

const showError = (message) => {
    if (message !== "")
    {
        console.log("--------------------------------------------------" + message + "--------------------------------------------------");
    }
}

const showPlusMenu = () => {
    console.clear(); // limpiar consola
    console.log("[Sumar números]\n\n");
    const num1 = madeFirstOperation ? prompt(">> Ingrese un número: ") : prompt(">> Ingrese el primer número: ");
    const num2 = madeFirstOperation ? undefined : prompt(">> Ingrese el segundo número: ");

    if (!madeFirstOperation)
    {
        if (isNumber(num1) && isNumber(num2))
        {
            result = Number(num1) + Number(num2); // suma los dos primeros números al total
            madeFirstOperation = true; // el usuario ya realizó su primera operación
            errorMessage = "";
        }
        else
        {
            errorMessage = "\nERROR: ¡Por favor, ingrese números válidos!\n";
        }
    }
    else
    {
        if (isNumber(num1))
        {
            result += Number(num1); // sumar último número a la cuenta actual
            errorMessage = "";
        }
        else
        {
            errorMessage = "\nERROR: ¡Por favor, ingrese números válidos!\n";
        }
    }
    mainMenu(); // volver al menú principal
}

const showMinusMenu = () => {
    console.clear(); // limpiar consola
    console.log("[Restar números]\n\n");
    const num1 = madeFirstOperation ? prompt(">> Ingrese un número: ") : prompt(">> Ingrese el primer número: ");
    const num2 = madeFirstOperation ? undefined : prompt(">> Ingrese el segundo número: ");

    if (!madeFirstOperation)
    {
        if (isNumber(num1) && isNumber(num2))
        {
            result = Number(num1) - Number(num2); // resta los dos primeros números al total
            madeFirstOperation = true; // el usuario ya realizó su primera operación
            errorMessage = "";
        }
        else
        {
            errorMessage = "\nERROR: ¡Por favor, ingrese números válidos!\n";
        }
    }
    else
    {
        if (isNumber(num1))
        {
            result -= Number(num1); // restar último número a la cuenta actual
            errorMessage = "";
        }
        else
        {
            errorMessage = "\nERROR: ¡Por favor, ingrese números válidos!\n";
        }
    }
    mainMenu(); // volver al menú principal
}

const showMultiplyMenu = () => {
    console.clear(); // limpiar consola
    console.log("[Multiplicar números]\n\n");
    const num1 = madeFirstOperation ? prompt(">> Ingrese un número: ") : prompt(">> Ingrese el primer número: ");
    const num2 = madeFirstOperation ? undefined : prompt(">> Ingrese el segundo número: ");

    if (!madeFirstOperation)
    {
        if (isNumber(num1) && isNumber(num2))
        {
            result = Number(num1) * Number(num2); // multiplica los dos primeros números al total
            madeFirstOperation = true; // el usuario ya realizó su primera operación
            errorMessage = "";
        }
        else
        {
            errorMessage = "\nERROR: ¡Por favor, ingrese números válidos!\n";
        }
    }
    else
    {
        if (isNumber(num1))
        {
            result *= Number(num1); // multiplicar último número a la cuenta actual
            errorMessage = "";
        }
        else
        {
            errorMessage = "\nERROR: ¡Por favor, ingrese números válidos!\n";
        }
    }
    mainMenu(); // volver al menú principal
}

const showDivideMenu = () => {
    console.clear(); // limpiar consola
    console.log("[Dividir números]\n\n");
    const num1 = madeFirstOperation ? prompt(">> Ingrese un número: ") : prompt(">> Ingrese el primer número: ");
    const num2 = madeFirstOperation ? undefined : prompt(">> Ingrese el segundo número: ");

    if (!madeFirstOperation)
    {
        if (isNumber(num1) && isNumber(num2))
        {
            if (num2 !== 0)
            {
                result = Number(num1) / Number(num2); // divide los dos primeros números al total
                madeFirstOperation = true; // el usuario ya realizó su primera operación
                errorMessage = "";
            }
            else
            {
                errorMessage = "\nERROR: ¡No se puede dividir entre cero!\n";
            }
        }
        else
        {
            errorMessage = "\nERROR: ¡Por favor, ingrese números válidos!\n";
        }
    }
    else
    {
        if (isNumber(num1) && num1 === 0)
        {
            result /= Number(num1); // dividir último número a la cuenta actual
            errorMessage = "";
        }
        else if (isNumber(num1))
        {
            errorMessage = "\nERROR: ¡No se puede dividir entre cero!\n";
        }
        else
        {
            errorMessage = "\nERROR: ¡Por favor, ingrese números válidos!\n";
        }
    }
    mainMenu(); // volver al menú principal
}

// menú principal
const mainMenu = () =>
{
    console.clear(); // limpiar consola
    showError(errorMessage);

    console.log("¿Qué desea realizar? (Número actual: " + result + ")\n");
    console.log("1. Sumar");
    console.log("2. Restar");
    console.log("3. Multiplicar");
    console.log("4. Dividir");
    console.log("5. Ver resultado final");
    console.log("6. Salir\n");
    const menu = prompt(">> Ingrese un número: ");

    if (!isNumber(menu))
    {
        console.clear();
        errorMessage = "\nERROR: ¡Por favor, ingrese un número válido entre 1 y 6!.\n";
        showError(errorMessage); // mostrar mensaje de error
        return;
    }
    const menuParsed = Number(menu);
    switch(menuParsed)
    {
        case 1:
        {
            showPlusMenu();
            break;
        }
        case 2:
        {
            showMinusMenu();
            break;
        }
        case 3:
        {
            showMultiplyMenu();
            break;
        }
        case 4:
        {
            showDivideMenu();
            break;
        }
        case 5:
        {
            result !== 0 ? console.log("\n- El resultado final es: " + result + "\n") : console.log("\nERROR: No se ha realizado ninguna operación.\n");
            break;
        }
        case 6:
        {
            console.log("\n- Saliendo del programa...\n");
            process.exit(0);
            break;
        }
    }
}
mainMenu();