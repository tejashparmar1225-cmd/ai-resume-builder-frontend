// src/pages/ResumeBuilderPage.jsx

import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { Plus,FileText,Calendar,Layout,Pencil,Trash2,Loader2, } from "lucide-react";
import { Button } from "@/components/ui/button";

import ResumeBuilder from "@/components/resume/ResumeBuilder";
import ResumeTitleDialog from "@/components/resume/ResumeTitleDialog";
import ResumeDeleteDialog from "@/components/resume/ResumeDeleteDialog";

import PageHeader from "@/components/common/PageHeader";
import ErrorState from "@/components/common/ErrorState";
import EmptyState from "@/components/common/EmptyState";

import {
  getResumes,
  getResumeById,
  createResume,
  renameResume,
  deleteResume,
} from "@/services/resume.service";

import { useResumeStore } from "@/store/resumeStore";
import useAuthStore from "@/store/authStore";

// Safe API payload extraction filters
const getResumeListFromResponse = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.resumes)) return response.resumes;
  if (Array.isArray(response?.data?.resumes)) return response.data.resumes;
  if (Array.isArray(response?.data)) return response.data;
  return [];
};

const getSingleResumeFromResponse = (response) => {
  return response?.data?.resume || response?.resume || response?.data || response || null;
};

const ResumeBuilderPage = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { user, isAuthenticated } = useAuthStore();
  const userId = user?._id || user?.id;

  const { loadResume, setCurrentResumeId, setLoading, resetResume } = useResumeStore();

  const [isTitleDialogOpen, setIsTitleDialogOpen] = useState(false);
  const [isCreatingResume, setIsCreatingResume] = useState(false);
  const [renameTargetResume, setRenameTargetResume] = useState(null);
  const [deleteTargetResume, setDeleteTargetResume] = useState(null);

  /*
  =====================================
  FETCH ALL RESUMES (LIST VIEW MODE)
  =====================================
  */
  /*const {
    data: resumesData,
    isLoading: isResumesLoading,
    isError: isResumesError,
    error: resumesError,
    refetch: refetchResumes,
  } = useQuery({
    queryKey: ["resumes"],
    queryFn: getResumes,
    enabled: !resumeId,
    staleTime: 1000 * 60,
  });*/

  const {
    data: resumesData,
    isLoading: isResumesLoading,
    isError: isResumesError,
    error: resumesError,
    refetch: refetchResumes,
  } = useQuery({
    queryKey: ["resumes", userId],
    queryFn: () => getResumes(),
    enabled: isAuthenticated && !!userId && !resumeId,
    staleTime: 0,
  });

  const resumes = useMemo(() => getResumeListFromResponse(resumesData), [resumesData]);

  /*
  =====================================
  FETCH SINGLE RESUME (BUILDER MODE)
  =====================================
  */
  /*const {
    data: singleResumeData,
    isLoading: isSingleLoading,
    isError: isSingleError,
    error: singleError,
    refetch: refetchSingle,
  } = useQuery({
    queryKey: ["resume", resumeId],
    queryFn: () => getResumeById(resumeId),
    enabled: !!resumeId,
    staleTime: 1000 * 60,
  }); */

  const {
    data: singleResumeData,
    isLoading: isSingleLoading,
    isError: isSingleError,
    error: singleError,
    refetch: refetchSingle,
  } = useQuery({
    queryKey: ["resume", userId, resumeId],
    queryFn: () => getResumeById(resumeId),
    enabled: isAuthenticated && !!userId && !!resumeId,
    staleTime: 0,
  });

  /*
  =====================================
  STORE SYNC ORCHESTRATION
  =====================================
  */
  // Synchronize global store loading states with React Query fetching states
  useEffect(() => {
    setLoading(resumeId ? isSingleLoading : isResumesLoading);
  }, [resumeId, isSingleLoading, isResumesLoading, setLoading]);

  // Load retrieved resume data payload directly into global store state
  useEffect(() => {
    if (!singleResumeData || !resumeId) return;

    const resume = getSingleResumeFromResponse(singleResumeData);
    if (!resume) return;

    /*console.log("BUILDER PAGE LOADED RESUME:", {
      id: resume._id || resume.id,
      title: resume.title,
      template: resume.template,
      templateId: resume.templateId,
      templateKey: resume.templateKey,
      templateConfig: resume.templateConfig,
    });*/

    loadResume(resume);
    setCurrentResumeId(resume._id || resume.id || resumeId);
  }, [singleResumeData, resumeId, loadResume, setCurrentResumeId]);


/*
  =====================================
  Rename , Delete Resume
  =====================================
  */
  const deleteResumeMutation = useMutation({
    mutationFn: deleteResume,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["resumes", userId],
      });

      setDeleteTargetResume(null);
    },
    onError: (error) => {
      console.error("Failed to delete resume:", error);
    },
  });

  const renameResumeMutation = useMutation({
  mutationFn: ({ resumeId, title }) => renameResume(resumeId, title),
  onSuccess: async () => {
    await queryClient.invalidateQueries({
      queryKey: ["resumes", userId],
    });

    setRenameTargetResume(null);
  },
  onError: (error) => {
    console.error("Failed to rename resume:", error);
  },
});

const handleOpenDeleteDialog = (event, resume) => {
  event.preventDefault();
  event.stopPropagation();

  setDeleteTargetResume(resume);
};

const handleConfirmDeleteResume = () => {
  const id = deleteTargetResume?._id || deleteTargetResume?.id;

  if (!id) return;

  deleteResumeMutation.mutate(id);
};

const handleOpenRenameDialog = (event, resume) => {
  event.preventDefault();
  event.stopPropagation();

  setRenameTargetResume(resume);
};

const handleRenameResume = (title) => {
  const id = renameTargetResume?._id || renameTargetResume?.id;
  const currentTitle = renameTargetResume?.title || "Untitled Resume";
  const trimmedTitle = title.trim();

  if (!id || !trimmedTitle || trimmedTitle === currentTitle) {
    setRenameTargetResume(null);
    return;
  }

  renameResumeMutation.mutate({
    resumeId: id,
    title: trimmedTitle,
  });
};


  /*
  =====================================
  INTERACTIVE HANDLERS
  =====================================
  */
  const handleCreateResume = async (title) => {
    
    if (!isAuthenticated || !userId) {
      navigate("/auth/login");
      return;
    }
    try {
      setIsCreatingResume(true);
      const response = await createResume({ title: title.trim() });
      const savedResume = getSingleResumeFromResponse(response);
      const id = savedResume?._id || savedResume?.id;

      //await queryClient.invalidateQueries({ queryKey: ["resumes"] });

      await queryClient.invalidateQueries({queryKey: ["resumes", userId],});

      if (id) {
        setCurrentResumeId(id);
        loadResume(savedResume);
        setIsTitleDialogOpen(false);
        navigate(`/dashboard/resume-builder/${id}`, { replace: true });
      }
    } catch (err) {
      console.error("Failed to provision new database resume entry:", err);
    } finally {
      setIsCreatingResume(false);
    }
  };

  const handleOpenResume = (id) => {
    if (id) navigate(`/dashboard/resume-builder/${id}`);
  };

  /*
  =====================================
  CONDITIONAL VIEW INTERCEPTS
  =====================================
  */

  // 1. Single Resume loading structural skeleton
  if (isSingleLoading && resumeId) {
    return (
      <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/4 rounded bg-muted/70" />
          <div className="h-4 w-1/3 rounded bg-muted/60" />
          <div className="h-[60vh] rounded-xl border bg-muted/30 mt-8" />
        </div>
      </div>
    );
  }

  // 2. Single Resume error intercept notice
  if (isSingleError && resumeId) {
    return (
      <div className="p-4 sm:p-6 max-w-md mx-auto mt-12">
        <ErrorState
          title="Unable to load resume"
          description={singleError?.message || "Something went wrong while retrieving your document parameters."}
          actionLabel="Retry Connection"
          onAction={refetchSingle}
        />
      </div>
    );
  }

  /*
  =====================================
  RENDER VIEW ARCHITECTURES
  =====================================
  */

  // VIEW A: RESUME DASHBOARD LIST VIEW
  if (!resumeId) {
    return (
      <div className="space-y-6 p-4 sm:p-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5 border-muted/60">
          <PageHeader
            title="My Resumes"
            subtitle="Create, edit, and manage your resumes."
          />
          <Button
            type="button"
            className="sm:w-auto font-semibold shadow-sm shrink-0 self-start sm:self-center"
            onClick={() => {
              resetResume();
              setIsTitleDialogOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4 stroke-[2.5]" />
            Create Resume
          </Button>
        </div>

        {/* List Async Loading Blocks */}
        {isResumesLoading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((skeletonId) => (
              <div
                key={skeletonId}
                className="h-36 animate-pulse rounded-xl border border-muted/60 bg-muted/20"
              />
            ))}
          </div>
        )}

        {/* List Error Intercept Banner */}
        {isResumesError && (
          <ErrorState
            title="Failed to load portfolio indexes"
            description={resumesError?.message || "Could not synchronize document management system indexes."}
            actionLabel="Retry Sync"
            onAction={refetchResumes}
          />
        )}

        {/* Zero-State Empty Content Intercept */}
        {!isResumesLoading && !isResumesError && resumes.length === 0 && (
          <EmptyState
            title="No Resumes Found"
            description="You haven't provisioned an optimization profile yet. Create one now to begin tailoring."
            action={
              <Button
                type="button"
                onClick={() => {
                  resetResume();
                  setIsTitleDialogOpen(true);
                }}
              >
                <Plus className="mr-2 h-4 w-4 stroke-[2.5]" />
                Create First Resume
              </Button>
            }
          />
        )}

        {/* Resume List Cards */}
        {!isResumesLoading && resumes.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resumes.map((resume) => {
              const id = resume._id || resume.id;

              return (
                <div
                  key={id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleOpenResume(id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleOpenResume(id);
                    }
                  }}
                  className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm outline-none
            transition-all duration-200 hover:border-primary hover:shadow-md focus-visible:ring-2
           focus-visible:ring-primary dark:border-slate-800 dark:bg-slate-950 dark:hover:border-primary/70"
                >
                  <div className="mb-4 flex items-start gap-3.5">
                    <div
                      className="shrink-0 rounded-lg bg-primary/10 p-2.5 text-primary transition-colors group-hover:bg-primary
                                group-hover:text-primary-foreground dark:bg-primary/15">
                      <FileText className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <h3
                        className="truncate text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-primary dark:text-slate-50">
                        {resume.title || "Untitled Resume"}
                      </h3>

                      <p className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                        <Layout className="h-3.5 w-3.5 stroke-[1.5]" />
                        <span className="capitalize">
                          {resume.template || "modern"}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      <Calendar className="h-3.5 w-3.5 stroke-[1.5]" />

                      <span>
                        Updated:{" "}
                        {resume.updatedAt
                          ? new Date(resume.updatedAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                          : "N/A"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        title="Rename resume"
                        onClick={(event) => handleOpenRenameDialog(event, resume)}
                        disabled={renameResumeMutation.isPending}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:pointer-events-none disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                      >
                        {renameResumeMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Pencil className="h-4 w-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        title="Delete resume"
                        onClick={(event) => handleOpenDeleteDialog(event, resume)}
                        disabled={deleteResumeMutation.isPending}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-50 dark:text-slate-400 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                      >
                        {deleteResumeMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <ResumeTitleDialog
          open={isTitleDialogOpen}
          defaultTitle="My Resume"
          dialogTitle="Name your resume"
          dialogDescription="Enter a professional name so you can easily find this resume later."
          submitLabel="Create Resume"
          submittingLabel="Creating..."
          isSubmitting={isCreatingResume}
          onClose={() => setIsTitleDialogOpen(false)}
          onSubmit={handleCreateResume}
        />

        <ResumeTitleDialog
          open={!!renameTargetResume}
          defaultTitle={renameTargetResume?.title || "Untitled Resume"}
          dialogTitle="Rename resume"
          dialogDescription="Update the resume name so it is easier to identify later."
          submitLabel="Rename Resume"
          submittingLabel="Renaming..."
          isSubmitting={renameResumeMutation.isPending}
          onClose={() => {
            if (!renameResumeMutation.isPending) {
              setRenameTargetResume(null);
            }
          }}
          onSubmit={handleRenameResume}
        />

        <ResumeDeleteDialog
          open={!!deleteTargetResume}
          resumeTitle={deleteTargetResume?.title || "Untitled Resume"}
          isSubmitting={deleteResumeMutation.isPending}
          onClose={() => {
            if (!deleteResumeMutation.isPending) {
              setDeleteTargetResume(null);
            }
          }}
          onConfirm={handleConfirmDeleteResume}
        />

      </div>
    );
  }

  // VIEW B: INTERACTIVE RESUME BUILDER WORKSPACE
  return (
    <div className="space-y-6 p-4 sm:p-6 max-w-7xl mx-auto">
      <ResumeBuilder />
    </div>
  );
};

export default ResumeBuilderPage;