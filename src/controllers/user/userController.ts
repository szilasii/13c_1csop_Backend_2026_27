import type { Request, Response } from 'express';
import mysql from 'mysql2/promise';
import config from "../../app/config.ts";
import jwt from 'jsonwebtoken';

export const signIn = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    const connection = await mysql.createConnection(config.db)
    try {
        const [rows] = await connection.execute('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
        const users = rows as any[];       
        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
       if (!config.secret) {
        return res.status(500).json({ message: 'JWT secret is not defined' });
         }
        const token = jwt.sign({ id: users[0].id }, config.secret, { expiresIn: '2h' }); 
        res.status(200).json({ message: 'Sign-in successful', token });
    } catch (error) {
        console.error('Error signing in:', error);
        res.status(500).json({ message: 'Internal server error' });
    } finally {
        await connection.end();
    }
}
