export type UserRole = "attendee" | "organizer";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface ILogin {
    email: string;
    password: string;
}