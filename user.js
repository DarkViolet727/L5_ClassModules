export class User {
  constructor(name, age, isActive) {
    this._name = name;
    this._age = age;
    this._isActive = isActive;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    this._name = value;
  }

  get age() {
    return this._age;
  }

  set age(value) {
    this._age = value;
  }

  get isActive() {
    return this._isActive;
  }

  set isActive(value) {
    this._isActive = value;
  }

  show() {
    console.log(`Имя: ${this._name}, Возраст: ${this._age}, Активен: ${this._isActive}`);
  }

  delete() {
    this._name = null;
    this._age = null;
    this._isActive = null;
  }

  copy() {
    return this;
  }

  #deactivateUser() {
    this._isActive = false;
  }

  static clone(user) {
    return new User(user._name, user._age, user._isActive);
  }
}
