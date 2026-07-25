// src/utils/date.js

/* ==================================
   FORMAT DATE
================================== */

export const formatDate = (
  date,
  locale = "en-US",
  options = {}
) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString(
    locale,
    {
      year: "numeric",
      month: "short",
      day: "numeric",
      ...options,
    }
  );
};

/* ==================================
   FORMAT DATE & TIME
================================== */

export const formatDateTime = (
  date,
  locale = "en-US"
) => {
  if (!date) return "";

  return new Date(date).toLocaleString(
    locale,
    {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );
};

/* ==================================
   RELATIVE TIME
================================== */

export const timeAgo = (date) => {
  if (!date) return "";

  const seconds = Math.floor(
    (Date.now() -
      new Date(date).getTime()) /
      1000
  );

  const intervals = [
    {
      label: "year",
      seconds: 31536000,
    },
    {
      label: "month",
      seconds: 2592000,
    },
    {
      label: "week",
      seconds: 604800,
    },
    {
      label: "day",
      seconds: 86400,
    },
    {
      label: "hour",
      seconds: 3600,
    },
    {
      label: "minute",
      seconds: 60,
    },
  ];

  for (const interval of intervals) {
    const count = Math.floor(
      seconds /
        interval.seconds
    );

    if (count >= 1) {
      return `${count} ${interval.label}${
        count > 1 ? "s" : ""
      } ago`;
    }
  }

  return "Just now";
};

/* ==================================
   DATE DIFFERENCE
================================== */

export const differenceInDays = (
  startDate,
  endDate
) => {
  const start = new Date(
    startDate
  );

  const end = new Date(
    endDate
  );

  const diff =
    end.getTime() -
    start.getTime();

  return Math.floor(
    diff /
      (1000 * 60 * 60 * 24)
  );
};

/* ==================================
   ADD DAYS
================================== */

export const addDays = (
  date,
  days
) => {
  const result =
    new Date(date);

  result.setDate(
    result.getDate() +
      days
  );

  return result;
};

/* ==================================
   ADD MONTHS
================================== */

export const addMonths = (
  date,
  months
) => {
  const result =
    new Date(date);

  result.setMonth(
    result.getMonth() +
      months
  );

  return result;
};

/* ==================================
   START OF DAY
================================== */

export const startOfDay = (
  date = new Date()
) => {
  const d =
    new Date(date);

  d.setHours(
    0,
    0,
    0,
    0
  );

  return d;
};

/* ==================================
   END OF DAY
================================== */

export const endOfDay = (
  date = new Date()
) => {
  const d =
    new Date(date);

  d.setHours(
    23,
    59,
    59,
    999
  );

  return d;
};

/* ==================================
   IS TODAY
================================== */

export const isToday = (
  date
) => {
  const today =
    new Date();

  const target =
    new Date(date);

  return (
    today.toDateString() ===
    target.toDateString()
  );
};

/* ==================================
   IS FUTURE DATE
================================== */

export const isFutureDate = (
  date
) => {
  return (
    new Date(date) >
    new Date()
  );
};

/* ==================================
   IS PAST DATE
================================== */

export const isPastDate = (
  date
) => {
  return (
    new Date(date) <
    new Date()
  );
};

/* ==================================
   SUBSCRIPTION HELPERS
================================== */

export const getDaysRemaining =
  (expiryDate) => {
    if (!expiryDate)
      return 0;

    const days =
      differenceInDays(
        new Date(),
        expiryDate
      );

    return Math.max(
      0,
      days
    );
  };

export const isSubscriptionExpired =
  (expiryDate) => {
    return (
      getDaysRemaining(
        expiryDate
      ) <= 0
    );
  };

/* ==================================
   DATE RANGE
================================== */

export const getLastNDays = (
  days = 7
) => {
  const end =
    new Date();

  const start =
    addDays(
      end,
      -days
    );

  return {
    startDate: start,
    endDate: end,
  };
};

/* ==================================
   MONTH NAME
================================== */

export const getMonthName = (
  monthIndex
) => {
  return [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ][monthIndex];
};