const encontrarIndices = require('./encontrarIndices');

describe('Função encontrarIndices', () => {

    test('deve encontrar corretamente o maior e o menor valor', () => {
        expect(encontrarIndices([8, 15, 3, 20, 11])).toEqual({
            indiceMaior: 3,
            valorMaior: 20,
            indiceMenor: 2,
            valorMenor: 3
        });
    });

    test('deve funcionar com array crescente', () => {
        expect(encontrarIndices([1, 2, 3, 4, 5])).toEqual({
            indiceMaior: 4,
            valorMaior: 5,
            indiceMenor: 0,
            valorMenor: 1
        });
    });

    test('deve funcionar com array decrescente', () => {
        expect(encontrarIndices([5, 4, 3, 2, 1])).toEqual({
            indiceMaior: 0,
            valorMaior: 5,
            indiceMenor: 4,
            valorMenor: 1
        });
    });

});