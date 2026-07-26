const calcularMDC = require('./calcularMDC');

describe('Função calcularMDC', () => {

    test('deve retornar 6 para 48 e 18', () => {
        expect(calcularMDC(48, 18)).toBe(6);
    });

    test('deve retornar 1 para números primos entre si', () => {
        expect(calcularMDC(17, 5)).toBe(1);
    });

    test('deve retornar o próprio número quando os dois são iguais', () => {
        expect(calcularMDC(10, 10)).toBe(10);
    });

    test('deve retornar 5 quando um dos números é zero', () => {
        expect(calcularMDC(0, 5)).toBe(5);
    });

});