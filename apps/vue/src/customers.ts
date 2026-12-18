export type Customer = {
  id: number;
  name: string;
  city: string;
  contact: string;
  email: string;
  since: string;
  creditLimit: number;
  active: boolean;
};

export const customers: Customer[] = [
  {
    id: 1,
    name: "Copper Kettle Tea",
    city: "Portland, OR",
    contact: "Olivia Hart",
    email: "olivia@copperkettle.example",
    since: "2019-03-11",
    creditLimit: 40_000,
    active: true,
  },
  {
    id: 2,
    name: "Desert Bloom Labs",
    city: "Phoenix, AZ",
    contact: "Noah Bennett",
    email: "noah@desertbloom.example",
    since: "2021-08-02",
    creditLimit: 75_000,
    active: true,
  },
  {
    id: 3,
    name: "Magnolia Home",
    city: "Atlanta, GA",
    contact: "Maya Lindqvist",
    email: "maya@magnoliahome.example",
    since: "2018-05-21",
    creditLimit: 120_000,
    active: true,
  },
  {
    id: 4,
    name: "Summit Optics",
    city: "Denver, CO",
    contact: "Ethan Cole",
    email: "ethan@summitoptics.example",
    since: "2022-01-17",
    creditLimit: 60_000,
    active: true,
  },
  {
    id: 5,
    name: "Northwind Traders",
    city: "Seattle, WA",
    contact: "Priya Raman",
    email: "priya@northwind.example",
    since: "2017-10-09",
    creditLimit: 150_000,
    active: true,
  },
  {
    id: 6,
    name: "Coastal Glassworks",
    city: "Tampa, FL",
    contact: "Lucas Moreau",
    email: "lucas@coastalglass.example",
    since: "2020-06-30",
    creditLimit: 55_000,
    active: false,
  },
  {
    id: 7,
    name: "Silver Lake Dairy",
    city: "Madison, WI",
    contact: "Hannah Weiss",
    email: "hannah@silverlake.example",
    since: "2023-04-12",
    creditLimit: 35_000,
    active: true,
  },
  {
    id: 8,
    name: "Bluebonnet Nursery",
    city: "Austin, TX",
    contact: "Diego Alvarez",
    email: "diego@bluebonnet.example",
    since: "2021-11-26",
    creditLimit: 45_000,
    active: true,
  },
];
