import { readFile } from "node:fs/promises";

export interface User {
  id: string;
  name: string;
}

export class UserService {
  constructor(private path: string) {}

  async load(): Promise<User[]> {
    const raw = await readFile(this.path, "utf-8");
    return JSON.parse(raw);
  }
}

export function greet(name: string): string {
  return `Hello, ${name}`;
}
