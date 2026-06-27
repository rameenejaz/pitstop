const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegistration(input) {
  const errors = {};
  const firstName = String(input.firstName || '').trim();
  const lastName = String(input.lastName || '').trim();
  const email = String(input.email || '').trim().toLowerCase();
  const password = String(input.password || '');

  if (firstName.length < 1 || firstName.length > 100) errors.firstName = 'Enter a first name (up to 100 characters).';
  if (lastName.length < 1 || lastName.length > 100) errors.lastName = 'Enter a last name (up to 100 characters).';
  if (!emailPattern.test(email) || email.length > 254) errors.email = 'Enter a valid email address.';
  if (password.length < 12 || password.length > 72) errors.password = 'Use 12–72 characters for your password.';
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
    errors.password = 'Use upper- and lowercase letters plus a number.';
  }
  return { errors, value: { firstName, lastName, email, password } };
}

export function validateLogin(input) {
  const errors = {};
  const email = String(input.email || '').trim().toLowerCase();
  const password = String(input.password || '');
  if (!emailPattern.test(email)) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Enter your password.';
  return { errors, value: { email, password } };
}
