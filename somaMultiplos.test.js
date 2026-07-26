const somaMultiplos = require('./somaMultiplos');

describe('Função somaMultiplos', () => {

    test('deve retornar a soma correta', () => {
        expect(somaMultiplos()).toBe(156361);
    });

    test('deve retornar um número', () => {
        expect(typeof somaMultiplos()).toBe('number');
    });

    test('o resultado deve ser maior que zero', () => {
        expect(somaMultiplos()).toBeGreaterThan(0);
    });

});