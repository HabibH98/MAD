export function isEmailGeldig(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isAantalPersonenGeldig(personen: number): boolean {
  return Number.isInteger(personen) && personen >= 1 && personen <= 10;
}