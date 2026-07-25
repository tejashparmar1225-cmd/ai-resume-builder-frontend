// src/services/storage.service.js

const STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  USER: "user",
  THEME: "theme-storage",
  RESUME: "resume-storage",
  AI_DATA: "ai-storage",
  JOBS: "jobs-storage",
};

/* ==========================
   LOCAL STORAGE
========================== */

export const setLocalItem = (
  key,
  value
) => {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const getLocalItem = (
  key
) => {
  try {
    const item =
      localStorage.getItem(key);

    return item
      ? JSON.parse(item)
      : null;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const removeLocalItem =
  (key) => {
    localStorage.removeItem(key);
  };

export const clearLocalStorage =
  () => {
    localStorage.clear();
  };

/* ==========================
   SESSION STORAGE
========================== */

export const setSessionItem = (
  key,
  value
) => {
  try {
    sessionStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const getSessionItem =
  (key) => {
    try {
      const item =
        sessionStorage.getItem(key);

      return item
        ? JSON.parse(item)
        : null;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

export const removeSessionItem =
  (key) => {
    sessionStorage.removeItem(
      key
    );
  };

export const clearSessionStorage =
  () => {
    sessionStorage.clear();
  };

/* ==========================
   FILE HELPERS
========================== */

export const validateFile =
  (
    file,
    {
      maxSizeMB = 5,
      allowedTypes = [],
    } = {}
  ) => {
    if (!file) {
      return {
        valid: false,
        message:
          "No file selected",
      };
    }

    const maxSize =
      maxSizeMB *
      1024 *
      1024;

    if (file.size > maxSize) {
      return {
        valid: false,
        message: `Maximum file size is ${maxSizeMB}MB`,
      };
    }

    if (
      allowedTypes.length > 0 &&
      !allowedTypes.includes(
        file.type
      )
    ) {
      return {
        valid: false,
        message:
          "Invalid file type",
      };
    }

    return {
      valid: true,
      message: "Valid file",
    };
  };

export const getFileExtension =
  (filename) => {
    return filename
      .split(".")
      .pop()
      .toLowerCase();
  };

export const formatFileSize =
  (bytes) => {
    if (!bytes) return "0 Bytes";

    const sizes = [
      "Bytes",
      "KB",
      "MB",
      "GB",
    ];

    const i = Math.floor(
      Math.log(bytes) /
        Math.log(1024)
    );

    return (
      Math.round(
        bytes /
          Math.pow(1024, i) *
          100
      ) / 100 +
      " " +
      sizes[i]
    );
  };

/* ==========================
   DOWNLOAD HELPERS
========================== */

export const downloadFile = (
  blob,
  filename
) => {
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
};

export const downloadJSON = (
  data,
  filename = "data.json"
) => {
  const blob = new Blob(
    [
      JSON.stringify(
        data,
        null,
        2
      ),
    ],
    {
      type: "application/json",
    }
  );

  downloadFile(
    blob,
    filename
  );
};

/* ==========================
   IMPORT HELPERS
========================== */

export const parseJSONFile =
  (file) => {
    return new Promise(
      (
        resolve,
        reject
      ) => {
        const reader =
          new FileReader();

        reader.onload = (
          event
        ) => {
          try {
            const json =
              JSON.parse(
                event.target.result
              );

            resolve(json);
          } catch (error) {
            reject(error);
          }
        };

        reader.onerror =
          reject;

        reader.readAsText(
          file
        );
      }
    );
  };

/* ==========================
   STORAGE CHECKS
========================== */

export const isStorageAvailable =
  () => {
    try {
      const test =
        "__storage_test__";

      localStorage.setItem(
        test,
        test
      );

      localStorage.removeItem(
        test
      );

      return true;
    } catch {
      return false;
    }
  };

/* ==========================
   APP STORAGE CLEANUP
========================== */

export const clearAppStorage =
  () => {
    Object.values(
      STORAGE_KEYS
    ).forEach((key) => {
      localStorage.removeItem(
        key
      );
    });
  };

const storageService = {
  STORAGE_KEYS,

  setLocalItem,
  getLocalItem,
  removeLocalItem,
  clearLocalStorage,

  setSessionItem,
  getSessionItem,
  removeSessionItem,
  clearSessionStorage,

  validateFile,
  getFileExtension,
  formatFileSize,

  downloadFile,
  downloadJSON,

  parseJSONFile,

  isStorageAvailable,

  clearAppStorage,
};

export default storageService;