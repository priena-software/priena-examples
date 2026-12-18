import { customers } from "./customers";

export type Shipment = {
  id: string;
  customer: string;
  status: string;
  pickup: string;
  delivery: string;
  origin: string;
  destination: string;
  carrier: string;
  service: string;
  weight: number;
  pallets: number;
  distance: number;
  freight: number;
  fuel: number;
  insured: boolean;
  order: string;
  trailer: string;
  contact: string;
  notes: string;
};

const CARRIERS = [
  "Summit Haul",
  "Redwood Lines",
  "Harborline",
  "Northstar Cargo",
  "Prairie Link",
];

const CITIES = [
  "Atlanta, GA",
  "Boise, ID",
  "Chicago, IL",
  "Dallas, TX",
  "Denver, CO",
  "Miami, FL",
  "Nashville, TN",
  "Portland, OR",
  "Seattle, WA",
  "Tampa, FL",
];

const SERVICES = ["Ground", "Two-Day Air", "Overnight", "Freight LTL"];

// Half of the shipments have no note.
const NOTES = [
  "",
  "",
  "",
  "",
  "Call ahead",
  "Dock 4",
  "Liftgate needed",
  "Signature required",
];

// A seeded random, so the sample is the same on every load.
let seed = 7;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const between = (min: number, max: number) =>
  min + Math.floor(random() * (max - min + 1));
const pick = <T>(items: T[]) => items[between(0, items.length - 1)];

const dayFromToday = (days: number) => {
  const now = new Date();
  return new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + days),
  )
    .toISOString()
    .slice(0, 10);
};

const statusOf = (pickup: number, delivery: number) => {
  if (pickup > 0) return "booked";
  if (delivery <= 0) return "delivered";
  return random() < 0.3 ? "delayed" : "in-transit";
};

export const shipments: Shipment[] = Array.from({ length: 1000 }, (_, index) => {
  const pickup = between(-6, 3) - Math.floor(index / 4);
  const delivery = pickup + between(1, 6);
  const customer = pick(customers);
  const origin = pick(CITIES);
  const weight = between(40, 9000);
  return {
    id: `SHP-${20000 - index}`,
    customer: customer.name,
    status: statusOf(pickup, delivery),
    pickup: dayFromToday(pickup),
    delivery: dayFromToday(delivery),
    origin,
    destination: pick(CITIES.filter((city) => city !== origin)),
    carrier: pick(CARRIERS),
    service: pick(SERVICES),
    weight,
    pallets: Math.ceil(weight / 1500),
    distance: between(120, 2800),
    freight: Math.round(weight * 21 + between(9000, 90000)) / 100,
    fuel: between(180, 250) / 1000,
    insured: random() < 0.4,
    order: `PO-${between(41000, 48999)}`,
    trailer: `TR-${between(100, 999)}`,
    contact: customer.contact,
    notes: pick(NOTES),
  };
});
