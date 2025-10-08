import { getSpecials } from '../src/specials.js';

test('should return array with description when present', () => {
  const character = {
    special: [
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон',
      },
    ],
  };
  const result = getSpecials(character);
  expect(result).toEqual([
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон',
    },
  ]);
});

test('should use default description when missing', () => {
  const character = {
    special: [
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        // description отсутствует
      },
    ],
  };
  const result = getSpecials(character);
  expect(result).toEqual([
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...',
      description: 'Описание недоступно',
    },
  ]);
});

test('should handle mixed cases', () => {
  const character = {
    special: [
      { id: 1, name: 'A', icon: 'x', description: 'yes' },
      { id: 2, name: 'B', icon: 'y' },
    ],
  };
  const result = getSpecials(character);
  expect(result).toEqual([
    { id: 1, name: 'A', icon: 'x', description: 'yes' },
    { id: 2, name: 'B', icon: 'y', description: 'Описание недоступно' },
  ]);
});

test('should handle empty special array', () => {
  const character = { special: [] };
  expect(getSpecials(character)).toEqual([]);
});