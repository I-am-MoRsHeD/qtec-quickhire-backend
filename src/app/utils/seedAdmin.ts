import { envVars } from "../config/env"
import { IUser } from "../modules/auth/auth.interface";
import bcrypt from 'bcryptjs';
import { Auth } from "../modules/auth/auth.model";


export const seedAdmin = async () => {
    try {
        const isAdminExist = await Auth.findOne({ email: envVars.DEFAULT_ADMIN_EMAIL });

        if (isAdminExist) {
            console.log('Admin already exists!');
            return;
        };

        const bcryptedPassword = await bcrypt.hash(envVars.DEFAULT_ADMIN_PASSWORD, Number(envVars.BCRYPT_SALT_ROUNDS));

        const payload: IUser = {
            name: "Don banega Admin!",
            email: envVars.DEFAULT_ADMIN_EMAIL,
            password: bcryptedPassword,
            role: "ADMIN",
        }
        const admin = await Auth.create(payload);
        console.log(admin);
    } catch (error) {
        console.log(error);
    }
}