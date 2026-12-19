import type { OwnedSheet, RecordColumn } from "@priena/grid";
import { type Customer, customers } from "./customers";
import { type Shipment, shipments } from "./shipments";

const shipmentColumns: readonly RecordColumn<Shipment>[] = [
  { id: "id", header: "Shipment", width: 120, locked: true, pinned: true },
  { id: "customer", header: "Customer", width: 180 },
  {
    id: "status",
    header: "Status",
    width: 130,
    type: {
      kind: "list",
      options: [
        { value: "booked", label: "Booked" },
        { value: "in-transit", label: "In transit" },
        { value: "delayed", label: "Delayed" },
        { value: "delivered", label: "Delivered" },
      ],
    },
  },
  { id: "pickup", header: "Pickup", width: 120, type: { kind: "date" } },
  { id: "delivery", header: "Delivery", width: 120, type: { kind: "date" } },
  { id: "origin", header: "Origin", width: 150 },
  { id: "destination", header: "Destination", width: 150 },
  { id: "carrier", header: "Carrier", width: 160 },
  { id: "service", header: "Service", width: 130 },
  {
    id: "weight",
    header: "Weight, lb",
    width: 120,
    type: { kind: "auto" },
    format: { numberFormat: { type: "code", code: "#,##0" } },
    validation: [{ when: { type: "between", min: 1, max: 45_000 } }],
  },
  { id: "pallets", header: "Pallets", width: 100, type: { kind: "auto" } },
  {
    id: "distance",
    header: "Distance, mi",
    width: 130,
    type: { kind: "auto" },
    format: { numberFormat: { type: "code", code: "#,##0" } },
  },
  {
    id: "freight",
    header: "Freight",
    width: 120,
    type: { kind: "auto" },
    format: { numberFormat: { type: "code", code: "$#,##0.00" } },
  },
  {
    id: "fuel",
    header: "Fuel",
    width: 100,
    type: { kind: "auto" },
    format: { numberFormat: { type: "code", code: "0.0%" } },
  },
  {
    id: "insured",
    header: "Insured",
    width: 100,
    type: { kind: "boolean" },
  },
  { id: "order", header: "Order", width: 120 },
  { id: "trailer", header: "Trailer", width: 110 },
  { id: "contact", header: "Contact", width: 170 },
  { id: "notes", header: "Notes", width: 240 },
];

const customerColumns: readonly RecordColumn<Customer>[] = [
  { id: "name", header: "Customer", width: 200 },
  { id: "city", header: "City", width: 160 },
  { id: "contact", header: "Contact", width: 170 },
  { id: "email", header: "Email", width: 240 },
  { id: "since", header: "Customer since", width: 140, type: { kind: "date" } },
  {
    id: "creditLimit",
    header: "Credit limit",
    width: 140,
    type: { kind: "auto" },
    format: { numberFormat: { type: "code", code: "$#,##0" } },
  },
  { id: "active", header: "Active", width: 100, type: { kind: "boolean" } },
];

// The grid copies the rows once and owns them from then on.
export const SHEETS: [OwnedSheet<Shipment>, OwnedSheet<Customer>] = [
  {
    id: "shipments",
    name: "Shipments",
    rowKey: "id",
    columns: shipmentColumns,
    defaultRows: shipments,
    onDataChange: (change) => console.log("Shipments", change),
  },
  {
    id: "customers",
    name: "Customers",
    rowKey: "id",
    columns: customerColumns,
    defaultRows: customers,
    onDataChange: (change) => console.log("Customers", change),
  },
];

// What the person may do to the sheets.
export const SHEET_ACTIONS = [
  "add",
  "rename",
  "duplicate",
  "move",
  "remove",
] as const;
