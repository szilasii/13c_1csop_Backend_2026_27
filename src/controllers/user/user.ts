import config from "../../app/config.ts";
import mysql from 'mysql2/promise';

interface IUser {
  readonly id: number | null;
  name: string;
  email: string;
  password: string | null;
  role: 'admin' | 'user';
  avatar: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export class User implements IUser {
    private _id: number | null;
    private _name: string;
    private _email: string;
    private _password: string | null;
    private _role : 'admin' | 'user';
    private _avatar: string | null;
    private _createdAt: Date | null;
    private _updatedAt: Date | null;

    constructor(data: Partial<IUser> = {}) 
     {
        this._id = data.id || null;
        this._name = data.name || '';
        this._email = data.email || '';
        this._password = data.password || null;
        this._avatar = data.avatar || null;
        this._role = data.role || 'user';
        this._createdAt = data.createdAt || new Date();
        this._updatedAt = data.updatedAt || new Date();
    }

    get id(): number | null {
        return this._id;
    }

    get name(): string {
        return this._name;
    }

    get email(): string {
        return this._email;
    }

    // get password(): string {
    //     return this._password;
    // }

    get avatar(): string | null {
        return this._avatar;
    }
    get role(): 'admin' | 'user' {
        return this._role;
    }
    get createdAt(): Date | null {
        return this._createdAt;
    }

    get updatedAt(): Date | null {
        return this._updatedAt;
    }

    set name(value: string) {
        this._name = value;
    } 
    set email(value: string) {
        this._email = value;
    }
    set password(value: string) {
        this._password = value;
    }
    set role(value: 'admin' | 'user') {
        this._role = value;
    }
    set avatar(value: string | null) {
        this._avatar = value;
    }  
    set updatedAt(value:Date | null) {
        this._updatedAt = value
    }
    set createdAt(value:Date | null) {
        this._createdAt = value
    }
    toJSON(): Partial<IUser> {
        return {
            id: this._id,       
            name: this._name,
            email: this._email,
            role: this._role,
            avatar: this._avatar,
            createdAt: this._createdAt,
            updatedAt: this._updatedAt
        };
    }
    toSQLInsert(): Partial<IUser> {
        return {
            //id: this._id,       
            name: this._name,
            password: this._password,
            email: this._email,
            //role: this._role,
            avatar: this._avatar,
           // createdAt: this._createdAt,
           // updatedAt: this._updatedAt
        };
    }

    loadUserFromDatabase = async (userId: number):Promise<void> => {
        console.log(userId)
         if (!userId) {
            throw new Error('User ID is required for load data');
        }
        const connection = await mysql.createConnection(config.db)
        try {
             const [result]:any = await connection.query('select * from users where id = ?', [userId]);
             if (result.length === 0) {
                throw new Error('Error loading user');
             }
             const user:any = result[0]
            this._id = user.id
            this.name = user.name
            this.email = user.email
            this.role = user.role
            this.avatar = user.avatar
            this.createdAt = user.createdAt 
            this.updatedAt = user.updatedAt    
        }
        catch (error) {
            throw new Error('Error loading user');
        }
        finally {
             await connection.end();
        }
    }
    adduser = async ():Promise<Partial<IUser>> => {
        const connection = await mysql.createConnection(config.db);
        try {
            const [result] = await connection.query('INSERT INTO users SET ?', [this.toSQLInsert()]);
            const insertId = (result as any).insertId;
            this._id = insertId;
            return this.toJSON();
        } catch (error:any) {
            if (error.code === 'ER_DUP_ENTRY') {
                throw new Error('EMAIL_ALREADY_EXISTS');
            }
            console.log('Error adding user:', error);
            throw new Error('Error adding user');
        }
        finally {
            await connection.end();
        }
    }

    updateUser = async ():Promise<Partial<IUser>> => {
        if (!this._id) {
            throw new Error('User ID is required for update');
        }
        const connection = await mysql.createConnection(config.db);
        try {
            await connection.query('UPDATE users SET ? WHERE id = ?', [this.toSQLInsert(), this._id]);
            return this.toJSON();
        } catch (error) {
            console.log('Error updating user:', error);
            throw new Error('Error updating user');
        } finally {
            await connection.end();
        }      
    }
    deleteUser = async ():Promise<boolean> => {
        if (!this._id) {
            throw new Error('User ID is required for deletion');
        }
        const connection = await mysql.createConnection(config.db);
        try {
            await connection.query('delete from user WHERE id = ?', [this._id]);
            return true;
        } catch (error) {
            console.log('Error updating user:', error);
            throw new Error('Error updating user');
        } finally {
            await connection.end();
        }   
    }   
}