export type UserRole = "attendee" | "organizer";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}