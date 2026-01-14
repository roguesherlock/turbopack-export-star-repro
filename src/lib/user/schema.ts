import { z } from "zod"

export const AddressSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  address1: z.string(),
  city: z.string(),
  state: z.string(),
  postalCode: z.string(),
  country: z.string(),
})

export const InfoSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
})

export const CustomerSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  primaryBillingAddressId: z.number().nullable(),
  primaryShippingAddressId: z.number().nullable(),
})

export const Schema = {
  Address: AddressSchema,
  Info: InfoSchema,
  Customer: CustomerSchema,
}
