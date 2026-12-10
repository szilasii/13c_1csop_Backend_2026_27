import type { Request, Response } from 'express';
import mysql from 'mysql2/promise';
import config from "../../app/config.ts";
import jwt from 'jsonwebtoken';
import type { IUser } from '../../interface.ts';
import { User } from './user.ts';
import { checkRequiredFields } from '../../types/utils.ts';

export const signIn = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    const connection = await mysql.createConnection(config.db)
    try {
        const [rows] = await connection.execute('SELECT login(?,?) as logged_in', [email, password]) as any[];
        const logged_in = rows[0].logged_in;
        if (logged_in === -1) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        if (!config.secret) {
            return res.status(500).json({ message: 'JWT secret is not defined' });
        }
        const token = jwt.sign({ id: logged_in }, config.secret, { expiresIn: '2h' });
        res.status(200).json({ message: 'Sign-in successful', token });
    } catch (error) {
        console.error('Error signing in:', error);
        res.status(500).json({ message: 'Internal server error' });
    } finally {
        await connection.end();
    }
}
export const signUp = async (req: Request, res: Response): Promise<void> => {
    if (!checkRequiredFields(req.body as unknown as IUser, {}, ['name', 'email', 'password'])) {
        res.status(400).json({ message: 'Missing required fields' });
        return;
    }

    try {
        const newUser = new User(req.body as unknown as Partial<IUser>);
        await newUser.adduser()
        res.send(newUser.toJSON());
    } catch (error) {
        if (error instanceof Error && error.message === 'EMAIL_ALREADY_EXISTS') {
            res.status(400).json({ message: 'Email already exists' });
            return;
        }
        console.log('Error signing up:', error);
        res.status(500).json({ message: 'Internal server error' });
        return;
    }
}


export const userData = async (req: any, res: Response) => {
   
    const user = new User()
    await user.loadUserFromDatabase(req.user.id)
    res.send(user.toJSON())
}




