import { User } from "@/lib/user"

export async function POST(request: Request) {
  const result = await User.customerFromSession()

  if (!result.success) {
    return Response.json(result)
  }

  return Response.json({
    success: true,
    data: result.data.customer,
  })
}
