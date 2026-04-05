import jwt from 'jsonwebtoken';

export const jwttoken = {
    sign: (payload) => {
        try {
            return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });
        } catch (error) {
            throw new Error('Failed to sign JWT', { cause: error })
        }
    },
    verify: (token) => {
        try {
            return jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            throw new Error('Failed to verify JWT', { cause: error })
        }   
        }
}
