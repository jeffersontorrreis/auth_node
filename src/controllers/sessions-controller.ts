import { Request, Response } from "express"
import { AppError } from "@/utils/AppError"
import { authConfig } from "@/configs/auth"
import { sign } from "jsonwebtoken"

class SessionsController {
  async create(request: Request, response: Response) {

    const { name, password } = request.body

    const fakeUser = {
      id: 1,
      name: "Jefferson",
      password: "123456",
      role: "sales"
  }

    if (name !== fakeUser.name || password !== fakeUser.password) {
     throw new AppError("Invalid credentials", 401)
    }

    const { secret, expiresIn } = authConfig.jwt
    
    const token = sign({role: fakeUser.role}, secret, {
      expiresIn,
      subject: String(fakeUser.id),
    })

    return response.json({ token })
  }
}

export { SessionsController }
