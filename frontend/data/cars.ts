import type { Car } from "../types";
export const cars: Car[] = [
  {
    make: "Lamborghini",
    name: "Huracán",
    photo: "1612825173281-9a193378527e",
    power: 610,
    sprint: 3.2,
    speed: 325,
    price: 248000,
  },
  {
    make: "McLaren",
    name: "720S",
    photo: "1542362567-b07e54358753",
    power: 720,
    sprint: 2.9,
    speed: 341,
    price: 305000,
  },
  {
    make: "Porsche",
    name: "911",
    photo: "1614162692292-7ac56d7f7f1e",
    power: 450,
    sprint: 3.7,
    speed: 308,
    price: 139000,
  },
];
export const paints = [
  ["Rosso", "#dc292b", 0],
  ["Cobalt", "#2c55be", 3200],
  ["Titanium", "#929699", 2600],
  ["Oro", "#ee9415", 4900],
] as const;
