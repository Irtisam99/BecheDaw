// Simple checks for our forms.
// Each validate function returns an object like { email: "Enter your email" }.
// An empty object means there are no mistakes.

export type FormErrors = Record<string, string>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maxPhotoSize = 4 * 1024 * 1024; // 4 MB, because Vercel blocks bigger requests

export const passwordRules = [
  { label: "6+ characters", test: (text: string) => text.length >= 6 },
  { label: "1 uppercase letter", test: (text: string) => /[A-Z]/.test(text) },
  { label: "1 lowercase letter", test: (text: string) => /[a-z]/.test(text) },
];

export const isStrongPassword = (password: string) =>
  passwordRules.every((rule) => rule.test(password));

function checkEmail(email: string) {
  if (!email.trim()) return "Enter your email";
  if (!emailPattern.test(email.trim())) {
    return "Enter a full email, like name@example.com";
  }
}

export function checkPhoto(photo: File | null) {
  if (!photo) return "Add a profile photo";
  if (!photo.type.startsWith("image/")) return "Choose an image file";
  if (photo.size > maxPhotoSize) return "Choose a photo smaller than 4 MB";
}

export function validateLogin(values: { email: string; password: string }) {
  const errors: FormErrors = {};

  const emailError = checkEmail(values.email);
  if (emailError) errors.email = emailError;
  if (!values.password) errors.password = "Enter your password";

  return errors;
}

export function validateRegister(values: {
  photo: File | null;
  name: string;
  email: string;
  password: string;
}) {
  const errors: FormErrors = {};

  const photoError = checkPhoto(values.photo);
  if (photoError) errors.photo = photoError;

  if (!values.name.trim()) errors.name = "Enter your name";

  const emailError = checkEmail(values.email);
  if (emailError) errors.email = emailError;

  if (!values.password) errors.password = "Create a password";
  else if (!isStrongPassword(values.password)) {
    errors.password = "Your password is missing a rule below";
  }

  return errors;
}

export function validateListing(values: {
  photos: number;
  title: string;
  description: string;
  hasCategory: boolean;
  condition: string;
  price: string;
  location: string;
}) {
  const errors: FormErrors = {};

  if (values.photos === 0) errors.images = "Add at least 1 photo";
  if (values.title.trim().length < 5) {
    errors.title = "Use at least 5 letters for the title";
  }
  if (values.description.trim().length < 20) {
    errors.description = "Use at least 20 letters for the description";
  }
  if (!values.hasCategory) errors.categoryId = "Choose a category";
  if (!values.condition) errors.condition = "Choose a condition";
  if (!Number(values.price)) errors.price = "Enter a price";
  else if (Number(values.price) > 10_000_000) {
    errors.price = "The price is too high";
  }
  if (values.location.trim().length < 3) {
    errors.location = "Enter an area and a city";
  }

  return errors;
}
