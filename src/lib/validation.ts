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

// The payment company only accepts payments between these two amounts,
// so an item outside of them could never be bought. The server checks it too.
const MIN_PRICE = 10;
const MAX_PRICE = 500_000;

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
  else if (Number(values.price) < MIN_PRICE) {
    errors.price = "The lowest price is ৳10";
  } else if (Number(values.price) > MAX_PRICE) {
    errors.price = "The highest price is ৳5,00,000";
  }
  if (values.location.trim().length < 3) {
    errors.location = "Enter an area and a city";
  }

  return errors;
}

const phonePattern = /^(\+?88)?01[3-9]\d{8}$/; // a mobile number in Bangladesh

export function validateCheckout(values: {
  name: string;
  phone: string;
  address: string;
}) {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Enter the name of the person who gets the parcel";
  }
  if (!phonePattern.test(values.phone.trim())) {
    errors.phone = "Enter a number like 01712345678";
  }
  if (values.address.trim().length < 10) {
    errors.address = "Enter the house, road, area and city";
  }

  return errors;
}

export function validateContact(values: {
  name: string;
  email: string;
  message: string;
}) {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) errors.name = "Enter your name";
  const emailError = checkEmail(values.email);
  if (emailError) errors.email = emailError;
  if (values.message.trim().length < 10) {
    errors.message = "Use at least 10 letters";
  }

  return errors;
}
