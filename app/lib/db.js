// lib/prisma.js
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global;

export const db = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_NODE !== "production") globalForPrisma.prisma = db;