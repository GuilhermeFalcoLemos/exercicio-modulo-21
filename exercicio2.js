function encontrarIndices(array) {
    let indiceMaior = 0;
    let indiceMenor = 0;

    for (let i = 1; i < array.length; i++) {
        if (array[i] > array[indiceMaior]) {
            indiceMaior = i;
        }

        if (array[i] < array[indiceMenor]) {
            indiceMenor = i;
        }
    }

    return {
        indiceMaior,
        valorMaior: array[indiceMaior],
        indiceMenor,
        valorMenor: array[indiceMenor]
    };
}

const numeros = [8, 15, 3, 20, 11];

const resultado = encontrarIndices(numeros);

console.log(`Maior valor: ${resultado.valorMaior} (índice ${resultado.indiceMaior})`);
console.log(`Menor valor: ${resultado.valorMenor} (índice ${resultado.indiceMenor})`);