// src/utils/validators.js

/* ==================================
   EMAIL
================================== */

export function isValidEmail(email = "") {
  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(
    String(email).trim()
  );
}

/* ==================================
   PASSWORD
================================== */

export function isValidPassword(
  password = ""
) {
  // Minimum 8 chars
  // At least 1 uppercase
  // At least 1 lowercase
  // At least 1 number

  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  return regex.test(password);
}

/* ==================================
   PHONE
================================== */

export function isValidPhone(
  phone = ""
) {
  const regex =
    /^[0-9]{10,15}$/;

  return regex.test(
    String(phone).trim()
  );
}

/* ==================================
   URL
================================== */

export function isValidURL(
  url = ""
) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/* ==================================
   LINKEDIN
================================== */

export function isValidLinkedIn(
  url = ""
) {
  return (
    isValidURL(url) &&
    url.includes(
      "linkedin.com"
    )
  );
}

/* ==================================
   GITHUB
================================== */

export function isValidGitHub(
  url = ""
) {
  return (
    isValidURL(url) &&
    url.includes(
      "github.com"
    )
  );
}

/* ==================================
   REQUIRED
================================== */

export function isRequired(
  value
) {
  if (
    value === null ||
    value === undefined
  ) {
    return false;
  }

  if (
    typeof value ===
    "string"
  ) {
    return (
      value.trim()
        .length > 0
    );
  }

  return true;
}

/* ==================================
   LENGTH
================================== */

export function minLength(
  value = "",
  length = 1
) {
  return (
    String(value).trim()
      .length >= length
  );
}

export function maxLength(
  value = "",
  length = Infinity
) {
  return (
    String(value).trim()
      .length <= length
  );
}

/* ==================================
   NUMBER
================================== */

export function isNumber(
  value
) {
  return (
    !isNaN(value) &&
    value !== null &&
    value !== ""
  );
}

export function minValue(
  value,
  min
) {
  return (
    Number(value) >= min
  );
}

export function maxValue(
  value,
  max
) {
  return (
    Number(value) <= max
  );
}

/* ==================================
   FILE
================================== */

export function validateFileSize(
  file,
  maxSize
) {
  if (!file) return false;

  return (
    file.size <= maxSize
  );
}

export function validateFileType(
  file,
  allowedTypes = []
) {
  if (!file) return false;

  return allowedTypes.includes(
    file.type
  );
}

/* ==================================
   DATE
================================== */

export function isValidDate(
  date
) {
  return (
    !isNaN(
      new Date(date)
    )
  );
}

export function isFutureDate(
  date
) {
  return (
    new Date(date) >
    new Date()
  );
}

export function isPastDate(
  date
) {
  return (
    new Date(date) <
    new Date()
  );
}

/* ==================================
   RESUME SCORE
================================== */

export function isValidATSScore(
  score
) {
  return (
    score >= 0 &&
    score <= 100
  );
}

/* ==================================
   CREDIT CARD
================================== */

export function isValidCardNumber(
  cardNumber = ""
) {
  const cleaned =
    cardNumber.replace(
      /\s+/g,
      ""
    );

  return /^[0-9]{13,19}$/.test(
    cleaned
  );
}

export function isValidCVV(
  cvv = ""
) {
  return /^[0-9]{3,4}$/.test(
    cvv
  );
}

export function isValidExpiryDate(
  expiry = ""
) {
  const regex =
    /^(0[1-9]|1[0-2])\/([0-9]{2})$/;

  return regex.test(
    expiry
  );
}

/* ==================================
   GENERIC VALIDATOR
================================== */

export function validateField(
  value,
  rules = {}
) {
  const errors = [];

  if (
    rules.required &&
    !isRequired(value)
  ) {
    errors.push(
      "This field is required."
    );
  }

  if (
    rules.minLength &&
    !minLength(
      value,
      rules.minLength
    )
  ) {
    errors.push(
      `Minimum ${rules.minLength} characters required.`
    );
  }

  if (
    rules.maxLength &&
    !maxLength(
      value,
      rules.maxLength
    )
  ) {
    errors.push(
      `Maximum ${rules.maxLength} characters allowed.`
    );
  }

  if (
    rules.email &&
    !isValidEmail(value)
  ) {
    errors.push(
      "Invalid email address."
    );
  }

  return {
    isValid:
      errors.length === 0,
    errors,
  };
}