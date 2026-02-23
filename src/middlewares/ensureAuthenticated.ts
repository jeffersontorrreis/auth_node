import {Response, Request, NextFunction} from "express"
import { AppError } from "@/utils/AppError"
import { authConfig } from "@/configs/auth"
import { verify } from "jsonwebtoken"

interface TokenPayload {
  role: string
  sub: string
}

function ensureAuthenticated(request: Request, response: Response, next: NextFunction) {
  const authHeader = request.headers.authorization
    if (!authHeader) {
        throw new AppError("Token is missing", 401)
    }

  const [, token] = authHeader.split(" ")

  //console.log(token)

  const {sub: user_id, role} = verify(token, authConfig.jwt.secret) as TokenPayload

  //console.log(sub)

  request.user = {
    id: String(user_id),
    role,
  }

  return next()
}

export { ensureAuthenticated }