import { Admin } from './admin.js';

const admin1 = new Admin('Иван', 30, true, 'superadmin');
const admin2 = new Admin('Мария', 25, false, 'moderator');

const admins = [admin1, admin2];

const container = document.getElementById('output');

admins.forEach(a => {
  const p = document.createElement('p');
  p.textContent = a.show();
  container.appendChild(p);
});
