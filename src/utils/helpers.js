// src/utils/helpers.js

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/* ==================================
   CLASSNAME MERGER
================================== */

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/* ==================================
   TEXT HELPERS
================================== */

export function truncateText(
  text = "",
  maxLength = 100
) {
  if (!text) return "";

  return text.length > maxLength
    ? `${text.substring(
        0,
        maxLength
      )}...`
    : text;
}

export function capitalize(
  text = ""
) {
  if (!text) return "";

  return (
    text.charAt(0).toUpperCase() +
    text.slice(1)
  );
}

export function capitalizeWords(
  text = ""
) {
  if (!text) return "";

  return text
    .split(" ")
    .map(capitalize)
    .join(" ");
}

/* ==================================
   NUMBER HELPERS
================================== */

export function formatNumber(
  value = 0
) {
  return new Intl.NumberFormat(
    "en-US"
  ).format(value);
}

export function formatCurrency(
  amount = 0,
  currency = "USD",
  locale = "en-US"
) {
  return new Intl.NumberFormat(
    locale,
    {
      style: "currency",
      currency,
    }
  ).format(amount);
}

export function formatPercentage(
  value = 0,
  decimals = 0
) {
  return `${Number(value).toFixed(
    decimals
  )}%`;
}

/* ==================================
   FILE HELPERS
================================== */

export function formatFileSize(
  bytes = 0
) {
  if (!bytes) return "0 Bytes";

  const sizes = [
    "Bytes",
    "KB",
    "MB",
    "GB",
    "TB",
  ];

  const i = Math.floor(
    Math.log(bytes) /
      Math.log(1024)
  );

  return `${(
    bytes /
    Math.pow(1024, i)
  ).toFixed(2)} ${sizes[i]}`;
}

export function getFileExtension(
  fileName = ""
) {
  return fileName
    .split(".")
    .pop()
    ?.toLowerCase();
}

/* ==================================
   ID HELPERS
================================== */

export function generateId(
  prefix = ""
) {
  return `${prefix}${Date.now()}${Math.random()
    .toString(36)
    .substring(2, 8)}`;
}

/* ==================================
   DATE HELPERS
================================== */

export function formatDate(
  date,
  locale = "en-US"
) {
  if (!date) return "";

  return new Date(
    date
  ).toLocaleDateString(
    locale
  );
}

export function formatDateTime(
  date,
  locale = "en-US"
) {
  if (!date) return "";

  return new Date(
    date
  ).toLocaleString(
    locale
  );
}

/* ==================================
   CLIPBOARD
================================== */

export async function copyToClipboard(
  text
) {
  try {
    await navigator.clipboard.writeText(
      text
    );

    return true;
  } catch (error) {
    console.error(
      "Clipboard error:",
      error
    );

    return false;
  }
}

/* ==================================
   DOWNLOAD FILE
================================== */

export function downloadFile(
  blob,
  filename
) {
  const url =
    window.URL.createObjectURL(
      blob
    );

  const link =
    document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(
    link
  );

  link.click();

  document.body.removeChild(
    link
  );

  window.URL.revokeObjectURL(
    url
  );
}

/* ==================================
   ARRAY HELPERS
================================== */

export function uniqueArray(
  array = []
) {
  return [...new Set(array)];
}

export function groupBy(
  array = [],
  key
) {
  return array.reduce(
    (result, item) => {
      const group =
        item[key];

      result[group] =
        result[group] || [];

      result[group].push(item);

      return result;
    },
    {}
  );
}

/* ==================================
   OBJECT HELPERS
================================== */

export function isEmptyObject(
  obj
) {
  return (
    obj &&
    Object.keys(obj).length === 0
  );
}

export function omit(
  obj,
  keys = []
) {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([key]) =>
        !keys.includes(key)
    )
  );
}

/* ==================================
   DEBOUNCE
================================== */

export function debounce(
  callback,
  delay = 500
) {
  let timeout;

  return (...args) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

/* ==================================
   SLEEP
================================== */

export function sleep(
  ms = 1000
) {
  return new Promise(
    (resolve) =>
      setTimeout(
        resolve,
        ms
      )
  );
}