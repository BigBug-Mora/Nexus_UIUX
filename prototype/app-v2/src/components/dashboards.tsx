"use client";
import { type Role } from "@/demo/accounts";
import { Browse } from "./recipient";
import { Offers } from "./donor";
import { Runs } from "./volunteer";
export function Dashboard({ role }: {
    role: Role;
}) {
    return role === "recipient" ? <Browse /> : role === "donor" ? <Offers /> : <Runs />;
}
