import { useRef, useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Upload, FileText, Image as ImageIcon, X } from "lucide-react";
import FormError from "./FormError";

const UploadField = ({
  label,
  name,
  file,
  onFileChange,
  error,
  required = false,
  disabled = false,
  accept = ".pdf,.doc,.docx",
  maxSize = 5 * 1024 * 1024,
  progress = 0,
  className = "",
}) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const hasError = !!error;

  const isImage = file?.type?.startsWith("image/");

  // Safely manage runtime lifecycle allocation for localized object URLs to prevent memory leaks
  useEffect(() => {
    if (!file || !file.type?.startsWith("image/")) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  const validateFile = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.size > maxSize) {
      console.warn(`File rejected: Exceeds maximum boundary of ${maxSize / 1024 / 1024}MB`);
      return;
    }

    onFileChange?.(selectedFile);
  };

  const handleChange = (e) => {
    const selectedFile = e.target.files?.[0];
    validateFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (disabled) return;

    const selectedFile = e.dataTransfer.files?.[0];
    validateFile(selectedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const triggerFileInput = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerFileInput();
    }
  };

  const removeFile = (e) => {
    e.stopPropagation();
    onFileChange?.(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className={`space-y-1.5 w-full ${className}`}>
      {/* Label Heading Section */}
      {label && (
        <label
          htmlFor={name}
          className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
        >
          {label}
          {required && (
            <span className="ml-1 text-rose-500 dark:text-rose-400" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {/* Interactive Drag & Drop Area */}
      {!file && (
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={triggerFileInput}
          onKeyDown={handleKeyDown}
          aria-disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${name}-error` : undefined}
          className={`
            flex
            cursor-pointer
            flex-col
            items-center
            justify-center
            rounded-xl
            border-2
            border-dashed
            p-8
            text-center
            transition-all
            duration-200
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-primary/50
            focus-visible:ring-offset-2

            ${
              disabled
                ? "cursor-not-allowed bg-slate-50/50 dark:bg-slate-900/10 opacity-60"
                : "bg-slate-50/30 dark:bg-slate-950/10 hover:bg-slate-50 dark:hover:bg-slate-900/30"
            }

            ${
              hasError
                ? "border-rose-300 dark:border-rose-900/40 hover:border-rose-400"
                : "border-slate-200 dark:border-slate-800 hover:border-primary/50"
            }
          `}
        >
          <Upload 
            className={`mb-3 h-9 w-9 transition-colors ${hasError ? "text-rose-400" : "text-slate-400 dark:text-slate-500"}`} 
            strokeWidth={2} 
          />

          <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Upload a file
          </h4>

          <p className="mt-1 text-xs font-medium text-slate-400 dark:text-slate-500">
            Drag & drop or click to browse
          </p>

          <p className="mt-3 text-[11px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
            Max size: {maxSize / 1024 / 1024}MB &bull; {accept.replace(/\./g, "").toUpperCase()}
          </p>
        </div>
      )}

      {/* Hidden Native File Input Layer */}
      <input
        ref={inputRef}
        id={name}
        name={name}
        type="file"
        accept={accept}
        onChange={handleChange}
        disabled={disabled}
        className="hidden"
      />

      {/* Render Active File Visual Artifact States */}
      {file && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3.5 shadow-2xs">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-900 text-primary dark:text-slate-300">
                {isImage ? (
                  <ImageIcon className="h-5 w-5" strokeWidth={2} />
                ) : (
                  <FileText className="h-5 w-5" strokeWidth={2} />
                )}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {file.name}
                </p>

                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 tabular-nums">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={removeFile}
              aria-label="Remove asset file selection"
              className="rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 hover:text-rose-600 dark:hover:text-rose-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>

          {/* Inline Local Rendering Context for Image Assets */}
          {isImage && previewUrl && (
            <div className="relative mt-3.5 overflow-hidden rounded-lg border border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-900">
              <img
                src={previewUrl}
                alt="File upload preview representation"
                className="h-32 w-full object-contain object-center"
              />
            </div>
          )}

          {/* Core Upload Operation Network Progress Track Bar */}
          {progress > 0 && progress < 100 && (
            <div className="mt-3.5 space-y-1.5" aria-live="polite">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full bg-primary transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 tabular-nums">
                Uploading file context... {progress}%
              </p>
            </div>
          )}
        </div>
      )}

      {/* Local Validation Layer Display Slot */}
      {hasError && (
        <FormError 
          id={`${name}-error`} 
          error={error} 
          className="mt-1.5" 
        />
      )}
    </div>
  );
};

UploadField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  file: PropTypes.object,
  onFileChange: PropTypes.func.isRequired,
  error: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  accept: PropTypes.string,
  maxSize: PropTypes.number,
  progress: PropTypes.number,
  className: PropTypes.string,
};

export default UploadField;