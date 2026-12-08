export function validateLogin(email: string, password: string) {
  if (!email.includes('@') || !email.includes('.')) return 'Enter a valid email.';
  if (password.length === 0) return 'Enter your password.';
  return '';
}

export function validateSignUp(name: string, email: string, phone: string, password: string, confirm: string) {
  if (name.trim().length < 2) return 'Enter your full name.';
  if (!email.includes('@') || !email.includes('.')) return 'Enter a valid email.';
  if (!/^01[0125][0-9]{8}$/.test(phone)) return 'Enter a valid Egyptian phone number (11 digits, starts with 010, 011, 012 or 015).';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (password !== confirm) return 'Passwords do not match.';
  return '';
}

export function validateActivity(title: string, category: string, venue: string, time: string, maxPeople: string) {
  if (title.trim().length < 3) return 'Title must be at least 3 characters.';
  if (category === '') return 'Choose a category.';
  if (venue.trim() === '') return 'Enter a public venue.';
  if (time.trim() === '') return 'Enter a date and time.';
  const max = Number(maxPeople);
  if (!Number.isInteger(max) || max < 2 || max > 14) return 'Max people must be a number from 2 to 14.';
  return '';
}

export function validateMessage(text: string) {
  if (text.trim() === '') return 'Message cannot be empty.';
  if (text.length > 300) return 'Message is too long (max 300 characters).';
  return '';
}

export function validateProfile(name: string, bio: string) {
  if (name.trim().length < 2) return 'Enter your name.';
  if (bio.length > 150) return 'Bio is too long (max 150 characters).';
  return '';
}
