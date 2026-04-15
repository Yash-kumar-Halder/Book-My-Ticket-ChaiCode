import { hashPassword } from "../../utils/hash.js";
import { UserRepository } from "./user.repository.js";

export class UserService {
    static async register(data) {
        const existing = await UserRepository.findByEmail(data.email);
        if (existing) throw new Error("User already exists");

        const hashed = await hashPassword(data.password);

        return UserRepository.create({
            ...data,
            password: hashed,
        });
    }
}
