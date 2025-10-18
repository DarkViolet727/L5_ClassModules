import { User } from './user.js';

export class Admin extends User {
  constructor(name, age, isActive, role) {
    super(name, age, isActive);
    this._role = role;
  }

  get role() {
    return this._role;
  }

  set role(value) {
    this._role = value;
  }

  show() {
    console.log(`Имя: ${this._name}, Возраст: ${this._age}, Активен: ${this._isActive}, Роль: ${this._role}`);
  }

  delete() {
    this._name = null;
    this._age = null;
    this._isActive = null;
    this._role = null;
  }

  copy() {
    return this;
  }

  static clone(admin) {
    return new Admin(admin._name, admin._age, admin._isActive, admin._role);
  }
}
