// src/features/resume-builder/resumeHooks.js

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import useResumeSlice from "./resumeSlice";
import resumeService from "@/services/resume.service";
//import {buildResumePayloadFromTemplate,} from "./resumeUtils";

import {
  showSuccessToast,
  showErrorToast,
} from "@/components/ui/toast";

/* ==========================
   QUERY KEYS
========================== */

export const resumeQueryKeys = {
  all: ["resumes"],

  lists: () => [
    ...resumeQueryKeys.all,
    "list",
  ],

  list: (params = {}) => [
    ...resumeQueryKeys.lists(),
    params,
  ],

  detail: (resumeId) => [
    ...resumeQueryKeys.all,
    "detail",
    resumeId,
  ],

  templates: () => [
    ...resumeQueryKeys.all,
    "templates",
  ],

  publicTemplates: () => [
    ...resumeQueryKeys.all,
    "public-templates",
  ],

  ats: (resumeId) => [
    ...resumeQueryKeys.all,
    "ats",
    resumeId,
  ],
};

/* ==========================
   RESUME LIST
========================== */

export const useResumes = (params = {}) => {
  const setResumes = useResumeSlice(
    (state) => state.fetchResumes
  );

  return useQuery({
    queryKey: resumeQueryKeys.list(params),

    queryFn: () => setResumes(params),
  });
};

/* ==========================
   SINGLE RESUME
========================== */

export const useResume = (resumeId) => {
  const fetchResumeById = useResumeSlice(
    (state) => state.fetchResumeById
  );

  return useQuery({
    queryKey: resumeQueryKeys.detail(resumeId),

    queryFn: () =>
      fetchResumeById(resumeId),

    enabled: Boolean(resumeId),
  });
};

/* ==========================
   CREATE RESUME
========================== */

export const useCreateResume = () => {
  const queryClient = useQueryClient();

  const createResume = useResumeSlice(
    (state) => state.createResume
  );

  return useMutation({
    mutationFn: createResume,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: resumeQueryKeys.lists(),
      });

      showSuccessToast(
        "Resume created successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to create resume"
      );
    },
  });
};

/* ==========================
   SAVE / UPDATE RESUME
========================== */

export const useSaveResume = () => {
  const queryClient = useQueryClient();

  const saveResume = useResumeSlice(
    (state) => state.saveResume
  );

  return useMutation({
    mutationFn: saveResume,

    onSuccess: (resume) => {
      queryClient.invalidateQueries({
        queryKey: resumeQueryKeys.lists(),
      });

      if (resume?._id) {
        queryClient.invalidateQueries({
          queryKey:
            resumeQueryKeys.detail(
              resume._id
            ),
        });
      }

      showSuccessToast(
        "Resume saved successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to save resume"
      );
    },
  });
};

/* ==========================
   DELETE RESUME
========================== */

export const useDeleteResume = () => {
  const queryClient = useQueryClient();

  const deleteResume = useResumeSlice(
    (state) => state.deleteResume
  );

  return useMutation({
    mutationFn: deleteResume,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: resumeQueryKeys.lists(),
      });

      showSuccessToast(
        "Resume deleted successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to delete resume"
      );
    },
  });
};

/* ==========================
   DUPLICATE RESUME
========================== */

export const useDuplicateResume = () => {
  const queryClient = useQueryClient();

  const duplicateResume = useResumeSlice(
    (state) => state.duplicateResume
  );

  return useMutation({
    mutationFn: duplicateResume,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: resumeQueryKeys.lists(),
      });

      showSuccessToast(
        "Resume duplicated successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to duplicate resume"
      );
    },
  });
};

/* ==========================
   TEMPLATES
========================== */

export const useResumeTemplates = () => {
  const fetchTemplates = useResumeSlice(
    (state) => state.fetchTemplates
  );

  return useQuery({
    queryKey: resumeQueryKeys.templates(),

    queryFn: fetchTemplates,
  });
};


/* ==========================
   PUBLIC RESUME TEMPLATES
========================== */

export const usePublicResumeTemplates = () => {
  return useQuery({
    queryKey: resumeQueryKeys.publicTemplates(),

    queryFn: resumeService.getPublicTemplates,

    staleTime: 1000 * 60 * 60,
  });
};

/* ==========================
   CREATE RESUME FROM TEMPLATE
========================== */

/*export const useCreateResumeFromTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (template) => {
      const payload =
        buildResumePayloadFromTemplate(template);

      return await resumeService.createResume(payload);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: resumeQueryKeys.lists(),
      });

      showSuccessToast(
        "Resume created from template successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to create resume from template"
      );
    },
  });
}; */
/*
export const useCreateResumeFromTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (template) => {
      const payload = {
        title: `${template.name || "Untitled"} Resume`,

        template: template.slug || template.id || "modern",

        templateId: template.id || template.slug || "modern",

        templateConfig: template.config || template,
      };

      return await resumeService.createResume(payload);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: resumeQueryKeys.lists(),
      });

      showSuccessToast(
        "Resume created from template successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to create resume from template"
      );
    },
  });
};
*/

export const useCreateResumeFromTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (template) => {
      const templateKey =
        template?.slug ||
        template?.id ||
        template?.templateId ||
        template?.templateKey ||
        "modern";

      const templateConfig = {
        ...(template?.config || template || {}),

        id: templateKey,
        templateId: templateKey,
        templateKey,

        name: template?.name || templateKey,
        category: template?.category || templateKey,

        colors:
          template?.colors ||
          template?.config?.colors ||
          {},

        font:
          template?.font ||
          template?.fonts ||
          template?.config?.font ||
          template?.config?.fonts ||
          {
            heading: "Inter",
            body: "Inter",
          },

        fonts:
          template?.fonts ||
          template?.font ||
          template?.config?.fonts ||
          template?.config?.font ||
          {
            heading: "Inter",
            body: "Inter",
          },

        layout:
          template?.layout ||
          template?.config?.layout ||
          {},

        sections:
          template?.sections ||
          template?.config?.sections ||
          [],
      };

      const payload = {
        title: `${template?.name || "Untitled"} Resume`,

        template: templateKey,
        templateId: templateKey,
        templateKey,

        templateConfig,
      };

      return await resumeService.createResume(payload);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: resumeQueryKeys.lists(),
      });

      showSuccessToast(
        "Resume created from template successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
        "Failed to create resume from template"
      );
    },
  });
};

/* ==========================
   APPLY TEMPLATE
========================== */

export const useApplyTemplate = () => {
  const queryClient = useQueryClient();

  const applyTemplate = useResumeSlice(
    (state) => state.applyTemplate
  );

  return useMutation({
    mutationFn: applyTemplate,

    onSuccess: (resume) => {
      if (resume?._id) {
        queryClient.invalidateQueries({
          queryKey:
            resumeQueryKeys.detail(
              resume._id
            ),
        });
      }

      showSuccessToast(
        "Template applied successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to apply template"
      );
    },
  });
};

/* ==========================
   ATS SCORE
========================== */

export const useATSScore = () => {
  const fetchATSScore = useResumeSlice(
    (state) => state.fetchATSScore
  );

  return useMutation({
    mutationFn: fetchATSScore,

    onSuccess: () => {
      showSuccessToast(
        "ATS score calculated"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to calculate ATS score"
      );
    },
  });
};

/* ==========================
   EXPORT PDF
========================== */

export const useExportResumePDF = () => {
  const exportPDF = useResumeSlice(
    (state) => state.exportPDF
  );

  return useMutation({
    mutationFn: exportPDF,

    onSuccess: () => {
      showSuccessToast(
        "Resume exported successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to export resume"
      );
    },
  });
};

/* ==========================
   RESUME IMPORT / UPLOAD
========================== */

export const useUploadResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: resumeService.uploadResume,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: resumeQueryKeys.lists(),
      });

      showSuccessToast(
        "Resume uploaded successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to upload resume"
      );
    },
  });
};

/* ==========================
   LOCAL BUILDER STATE
========================== */

export const useResumeBuilderState = () => {
  return useResumeSlice();
};

export const useCurrentResume = () => {
  return useResumeSlice(
    (state) => state.currentResume
  );
};

export const useResumeActions = () => {
  const updateResumeField =
    useResumeSlice(
      (state) =>
        state.updateResumeField
    );

  const updatePersonalInfo =
    useResumeSlice(
      (state) =>
        state.updatePersonalInfo
    );

  const addSectionItem =
    useResumeSlice(
      (state) =>
        state.addSectionItem
    );

  const updateSectionItem =
    useResumeSlice(
      (state) =>
        state.updateSectionItem
    );

  const removeSectionItem =
    useResumeSlice(
      (state) =>
        state.removeSectionItem
    );

  const reorderSectionItems =
    useResumeSlice(
      (state) =>
        state.reorderSectionItems
    );

  const updateSkills =
    useResumeSlice(
      (state) =>
        state.updateSkills
    );

  const setTemplate =
    useResumeSlice(
      (state) => state.setTemplate
    );

  const setSelectedSection =
    useResumeSlice(
      (state) =>
        state.setSelectedSection
    );

  const setPreviewMode =
    useResumeSlice(
      (state) =>
        state.setPreviewMode
    );

  const resetCurrentResume =
    useResumeSlice(
      (state) =>
        state.resetCurrentResume
    );

  return {
    updateResumeField,
    updatePersonalInfo,

    addSectionItem,
    updateSectionItem,
    removeSectionItem,
    reorderSectionItems,

    updateSkills,
    setTemplate,
    setSelectedSection,
    setPreviewMode,
    resetCurrentResume,
  };
};

/* ==========================
   RESUME STATUS
========================== */

export const useResumeStatus = () => {
  const isDirty = useResumeSlice(
    (state) => state.isDirty
  );

  const isLoading = useResumeSlice(
    (state) => state.isLoading
  );

  const isSaving = useResumeSlice(
    (state) => state.isSaving
  );

  const isExporting = useResumeSlice(
    (state) => state.isExporting
  );

  const error = useResumeSlice(
    (state) => state.error
  );

  const atsResult = useResumeSlice(
    (state) => state.atsResult
  );

  return {
    isDirty,
    isLoading,
    isSaving,
    isExporting,
    error,
    atsResult,
  };
};