import { createUser, findUserByEmail } from "../services/auth.service.js";
import { cookies } from "../utils/cookies.js";
import { jwttoken } from "../utils/jwt.js";
import { loginSchema, signupSchema } from "../validations/auth.validations.js";

const usersafe = (user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
})


export const signup = async (req, res, next) => {
    try {
        const validationResult = signupSchema.safeParse(req.body);
        if (!validationResult.success) {
            return res.status(400).json({ error: 'Validation Error', details: validationResult.error.errors });
        }

        const { name, email, password, role } = validationResult.data;
        const user = await createUser({ name, email, password, role });

        const token = jwttoken.sign({ id: user.id, email: user.email, role: user.role });
        cookies.set(res, 'token', token);
        res.status(201).json({ message: 'User created successfully', user: usersafe(user), token });

    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error', message: error.message })       
        next(error);
    }
}

export const login = async (req, res, next) => {
    try {
        const validationResult = loginSchema.safeParse(req.body);
        if (!validationResult.success) {
            return res.status(400).json({ error: 'Validation Error', details: validationResult.error.errors });
        }
        const { email, password } = validationResult.data;
        const user = await findUserByEmail({email, password});
        const token = jwttoken.sign({ id: user.id, email: user.email, role: user.role });
        cookies.set(res, 'token', token);
        res.status(200).json({ message: 'Login successful', user: usersafe(user), token });


    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error', message: error.message });
        next(error);
    }
}