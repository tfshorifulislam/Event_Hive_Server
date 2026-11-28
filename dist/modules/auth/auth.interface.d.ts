export type UserRole = "attendee" | "organizer";
export interface i_user {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
}
export interface i_login {
    email: string;
    password: string;
}
//# sourceMappingURL=auth.interface.d.ts.map