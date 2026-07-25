// src/components/resume/ResumeTitleDialog.jsx

import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const ResumeTitleDialog = ({
  open,
  defaultTitle = "My Resume",
  dialogTitle = "Name your resume",
  dialogDescription = "Enter a professional name so you can easily find this resume later.",
  inputLabel = "Resume Name",
  placeholder = "e.g., Senior Frontend Developer",
  submitLabel = "Create Resume",
  submittingLabel = "Creating...",
  isSubmitting = false,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState(defaultTitle);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(defaultTitle || "My Resume");
      setError("");
    }
  }, [open, defaultTitle]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setError("Resume name is required.");
      return;
    }

    if (cleanTitle.length > 120) {
      setError("Resume name cannot exceed 120 characters.");
      return;
    }

    onSubmit?.(cleanTitle);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen && !isSubmitting) {
          onClose?.();
        }
      }}
    >
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{dialogTitle}</DialogTitle>
            <DialogDescription>{dialogDescription}</DialogDescription>
          </DialogHeader>

          <div className="mt-5 space-y-3">
            <div className="space-y-1.5">
              <label
                htmlFor="resume-title"
                className="text-sm font-medium text-slate-900 dark:text-slate-100"
              >
                {inputLabel}
              </label>

              <Input
                id="resume-title"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  if (error) setError("");
                }}
                placeholder={placeholder}
                autoFocus
                disabled={isSubmitting}
                aria-invalid={!!error}
                aria-describedby={error ? "resume-title-error" : undefined}
                className={
                  error
                    ? "border-destructive focus-visible:ring-destructive/20"
                    : ""
                }
              />
            </div>

            {error && (
              <p
                id="resume-title-error"
                className="text-sm font-medium text-destructive"
              >
                {error}
              </p>
            )}
          </div>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2
                    className="mr-2 h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  {submittingLabel}
                </>
              ) : (
                submitLabel
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

ResumeTitleDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  defaultTitle: PropTypes.string,
  dialogTitle: PropTypes.string,
  dialogDescription: PropTypes.string,
  inputLabel: PropTypes.string,
  placeholder: PropTypes.string,
  submitLabel: PropTypes.string,
  submittingLabel: PropTypes.string,
  isSubmitting: PropTypes.bool,
  onClose: PropTypes.func,
  onSubmit: PropTypes.func,
};

export default ResumeTitleDialog;