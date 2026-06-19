import { UserRole } from "src/user/enum/user-role.enum"

export type AuthJwtPayload = {
    sub: {
        userId: string,
        role: UserRole
    }
}