import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface User {
    id: bigint;
    createdAt: bigint;
    role: UserRole;
    email: string;
}
export enum UserRole {
    coach = "coach",
    athlete = "athlete"
}
export interface backendInterface {
    getUsers(): Promise<Array<User>>;
    registerUser(email: string, role: UserRole): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
