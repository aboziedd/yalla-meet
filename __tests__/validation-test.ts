import { validateActivity, validateLogin, validateSignUp } from '../src/utils/validation';

describe('validation', () => {
  test('login needs a valid email and a password', () => {
    expect(validateLogin('adam@bue.edu.eg', 'secret123')).toBe('');
    expect(validateLogin('adam', 'secret123')).toBe('Enter a valid email.');
    expect(validateLogin('adam@bue.edu.eg', '')).toBe('Enter your password.');
  });

  test('sign up checks the Egyptian phone number and matching passwords', () => {
    expect(validateSignUp('Adam', 'adam@bue.edu.eg', '01012345678', 'password1', 'password1')).toBe('');
    expect(validateSignUp('Adam', 'adam@bue.edu.eg', '0123', 'password1', 'password1')).toContain('phone');
    expect(validateSignUp('Adam', 'adam@bue.edu.eg', '01012345678', 'password1', 'password2')).toBe('Passwords do not match.');
  });

  test('an activity needs 2 to 14 people', () => {
    expect(validateActivity('Padel', 'Sports', 'BUE Courts', 'Today, 8 PM', '4')).toBe('');
    expect(validateActivity('Padel', 'Sports', 'BUE Courts', 'Today, 8 PM', '1')).toBe('Max people must be a number from 2 to 14.');
    expect(validateActivity('Padel', 'Sports', 'BUE Courts', 'Today, 8 PM', '20')).toBe('Max people must be a number from 2 to 14.');
  });
});
