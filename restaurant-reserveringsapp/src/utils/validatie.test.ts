import { describe, test, expect } from '@jest/globals';

import {
  isEmailGeldig,
  isAantalPersonenGeldig,
} from './validatie';

describe('Reserveringsvalidatie', () => {

  test('Geldig e-mailadres', () => {
    expect(isEmailGeldig('test@gmail.com')).toBe(true);
  });

  test('Ongeldig e-mailadres', () => {
    expect(isEmailGeldig('testgmail.com')).toBe(false);
  });

  test('Leeg e-mailadres', () => {
    expect(isEmailGeldig('')).toBe(false);
  });

  test('Reservering voor 2 personen', () => {
    expect(isAantalPersonenGeldig(2)).toBe(true);
  });

  test('Reservering voor 1 persoon', () => {
    expect(isAantalPersonenGeldig(1)).toBe(true);
  });

  test('Reservering voor 10 personen', () => {
    expect(isAantalPersonenGeldig(10)).toBe(true);
  });

  test('Reservering voor 0 personen', () => {
    expect(isAantalPersonenGeldig(0)).toBe(false);
  });

  test('Reservering voor 11 personen', () => {
    expect(isAantalPersonenGeldig(11)).toBe(false);
  });

});