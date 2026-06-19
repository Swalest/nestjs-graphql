import { UserRole } from "src/user/enum/user-role.enum"

export type JwtUser = {
    userId: string,
    role: UserRole
}