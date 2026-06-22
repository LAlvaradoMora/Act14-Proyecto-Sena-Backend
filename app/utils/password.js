import crypto from 'crypto';

const KEY_LENGTH = 64;

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  try {
    if (!stored || !stored.includes(':')) {
      return false;
    }

    const [salt, hash] = stored.split(':');
    const verifyHash = crypto.scryptSync(password, salt, KEY_LENGTH).toString('hex');
    
    return hash === verifyHash;
  } catch (error) {
    console.error('Error verificando contraseña:', error);
    return false;
  }
}