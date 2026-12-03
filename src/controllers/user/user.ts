interface IUser {
  readonly id: number | null;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  avatar: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export class User implements IUser {
    readonly  _id: number | null;
    private _name: string;
    private _email: string;
    private _password: string;
    private _role : 'admin' | 'user';
    private _avatar: string | null;
    private _createdAt: Date | null;
    private _updatedAt: Date | null;

    constructor(
        id: number | null = null,
        name: string,
        email: string,
        password: string,
        role: 'admin' | 'user' = 'user',
        avatar: string | null = null,
        createdAt: Date | null = null,
        updatedAt: Date | null = null
    ) {
        this._id = id;
        this._name = name;
        this._email = email;
        this._password = password;
        this._avatar = avatar;
        this._role = role;
        this._createdAt = createdAt;
        this._updatedAt = updatedAt;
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
}