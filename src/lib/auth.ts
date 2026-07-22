import { addDoc, collection, getDocs, query, updateDoc, where, doc } from "firebase/firestore";
import { db } from "./firebase";
import { generateSalt, hashPassword, verifyPassword } from "./hash";
import type { AppUser } from "@/types";

const USERS = "users";

export interface AuthUserDoc extends AppUser {
  passwordHash: string;
  salt: string;
}

export async function signUp(input: {
  companyName: string;
  fullName: string;
  email: string;
  password: string;
}): Promise<AppUser> {
  const email = input.email.trim().toLowerCase();
  const existing = await getDocs(query(collection(db, USERS), where("email", "==", email)));
  if (!existing.empty) {
    throw new Error("An account with that email already exists.");
  }
  const salt = generateSalt();
  const passwordHash = await hashPassword(input.password, salt);
  const createdAt = Date.now();
  const docRef = await addDoc(collection(db, USERS), {
    companyName: input.companyName,
    fullName: input.fullName,
    email,
    passwordHash,
    salt,
    createdAt,
  });
  return {
    id: docRef.id,
    companyName: input.companyName,
    fullName: input.fullName,
    email,
    createdAt,
  };
}

export async function login(email: string, password: string): Promise<AppUser> {
  const normalized = email.trim().toLowerCase();
  const snap = await getDocs(query(collection(db, USERS), where("email", "==", normalized)));
  if (snap.empty) throw new Error("Invalid email or password.");
  const d = snap.docs[0];
  const data = d.data() as Omit<AuthUserDoc, "id">;
  const ok = await verifyPassword(password, data.salt, data.passwordHash);
  if (!ok) throw new Error("Invalid email or password.");
  return {
    id: d.id,
    companyName: data.companyName,
    fullName: data.fullName,
    email: data.email,
    createdAt: data.createdAt,
  };
}

export async function updateProfile(
  userId: string,
  patch: Partial<Pick<AppUser, "companyName" | "fullName" | "email">>,
): Promise<void> {
  const clean: Record<string, unknown> = { ...patch };
  if (typeof clean.email === "string") clean.email = (clean.email as string).trim().toLowerCase();
  await updateDoc(doc(db, USERS, userId), clean);
}

export async function changePassword(userId: string, currentPassword: string, newPassword: string) {
  const snap = await getDocs(query(collection(db, USERS), where("__name__", "==", userId)));
  if (snap.empty) throw new Error("Account not found.");
  const d = snap.docs[0];
  const data = d.data() as AuthUserDoc;
  const ok = await verifyPassword(currentPassword, data.salt, data.passwordHash);
  if (!ok) throw new Error("Current password is incorrect.");
  const salt = generateSalt();
  const passwordHash = await hashPassword(newPassword, salt);
  await updateDoc(doc(db, USERS, userId), { salt, passwordHash });
}