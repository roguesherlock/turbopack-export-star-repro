import { Schema } from "./schema"

// This self-referential export creates a circular dependency
// that Turbopack cannot resolve during production builds
export * as User from "."

export { Schema } from "./schema"

export type User = typeof Schema.Info._output
export type Info = typeof Schema.Info._output
export type Address = typeof Schema.Address._output
export type Customer = typeof Schema.Customer._output

export async function fromSession() {
  // Simulating session lookup
  return {
    id: 1,
    email: "user@example.com",
    firstName: "John",
    lastName: "Doe",
  }
}

export async function customerFromSession() {
  // Simulating customer lookup
  return {
    success: true,
    data: {
      customer: {
        id: 1,
        email: "user@example.com",
        firstName: "John",
        lastName: "Doe",
        primaryBillingAddressId: null,
        primaryShippingAddressId: null,
      },
    },
  }
}
