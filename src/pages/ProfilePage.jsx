// src/pages/ProfilePage.jsx

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Award,
  Briefcase,
  CheckCircle2,
  Crown,
  Edit3,
  FileText,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import PageLoader from "@/components/loaders/PageLoader";
import profileService from "@/services/profile.service";

const EMPTY_FORM = {
  fullName: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  linkedin: "",
  github: "",
  bio: "",
  skills: [],
};

const inputClassName = `
  h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm
  text-slate-900 outline-none transition
  placeholder:text-slate-400
  focus:border-primary focus:ring-2 focus:ring-primary/20

  disabled:cursor-not-allowed
  disabled:bg-slate-100
  disabled:text-slate-700
  disabled:opacity-100

  dark:border-slate-700
  dark:bg-slate-950
  dark:text-slate-100
  dark:placeholder:text-slate-500

  dark:disabled:bg-slate-900
  dark:disabled:text-slate-300
  dark:disabled:opacity-100
`;

const textareaClassName = `
  min-h-32 w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2.5
  text-sm text-slate-900 outline-none transition
  placeholder:text-slate-400
  focus:border-primary focus:ring-2 focus:ring-primary/20

  disabled:cursor-not-allowed
  disabled:bg-slate-100
  disabled:text-slate-700
  disabled:opacity-100

  dark:border-slate-700
  dark:bg-slate-950
  dark:text-slate-100
  dark:placeholder:text-slate-500

  dark:disabled:bg-slate-900
  dark:disabled:text-slate-300
  dark:disabled:opacity-100
`;

const getImageUrl = (value) => {
  if (!value) return "";
  if (typeof value === "string") return value;

  return value.url || value.secure_url || value.path || "";
};

const unwrapProfileResponse = (response) => {
  let current = response;

  // Remove Axios / ApiResponse wrappers without discarding the actual user.
  for (let index = 0; index < 5; index += 1) {
    if (!current || typeof current !== "object" || Array.isArray(current)) {
      break;
    }

    if (current.user && typeof current.user === "object") {
      return current.user;
    }

    if (current.data && typeof current.data === "object") {
      current = current.data;
      continue;
    }

    break;
  }

  return current && typeof current === "object" ? current : {};
};

const normalizeProfile = (response) => {
  const source = unwrapProfileResponse(response);
  const nestedProfile =
    source?.profile && typeof source.profile === "object"
      ? source.profile
      : {};
  const socialLinks =
    nestedProfile?.socialLinks && typeof nestedProfile.socialLinks === "object"
      ? nestedProfile.socialLinks
      : {};

  const skillsSource =
    source?.skills ?? nestedProfile?.skills ?? [];

  return {
    ...source,
    fullName: source?.fullName || source?.name || "",
    headline: source?.headline || nestedProfile?.headline || "",
    email: source?.email || "",
    phone:
      source?.phone ||
      source?.phoneNumber ||
      nestedProfile?.phone ||
      nestedProfile?.phoneNumber ||
      "",
    location: source?.location || nestedProfile?.location || "",
    website:
      source?.website ||
      source?.portfolio ||
      nestedProfile?.website ||
      nestedProfile?.portfolio ||
      socialLinks?.portfolio ||
      "",
    linkedin:
      source?.linkedin ||
      nestedProfile?.linkedin ||
      socialLinks?.linkedin ||
      "",
    github:
      source?.github ||
      nestedProfile?.github ||
      socialLinks?.github ||
      "",
    bio:
      source?.bio ||
      source?.about ||
      source?.summary ||
      nestedProfile?.bio ||
      nestedProfile?.about ||
      nestedProfile?.summary ||
      "",
    avatar:
      getImageUrl(source?.avatar) ||
      getImageUrl(source?.profileImage) ||
      getImageUrl(nestedProfile?.avatar) ||
      getImageUrl(nestedProfile?.profileImage) ||
      "",
    skills: Array.isArray(skillsSource)
      ? skillsSource
          .map((skill) =>
            typeof skill === "string" ? skill : skill?.name || skill?.label || ""
          )
          .map((skill) => skill.trim())
          .filter(Boolean)
      : [],
    stats: source?.stats || nestedProfile?.stats || {},
    subscription: source?.subscription || {},
    activities: Array.isArray(source?.activities)
      ? source.activities
      : Array.isArray(nestedProfile?.activities)
        ? nestedProfile.activities
        : [],
    completionScore: Number(
      source?.completionScore || nestedProfile?.completionScore || 0
    ),
  };
};

const toFormData = (profile) => ({
  ...EMPTY_FORM,
  fullName: profile?.fullName || "",
  headline: profile?.headline || "",
  email: profile?.email || "",
  phone: profile?.phone || "",
  location: profile?.location || "",
  website: profile?.website || "",
  linkedin: profile?.linkedin || "",
  github: profile?.github || "",
  bio: profile?.bio || "",
  skills: Array.isArray(profile?.skills) ? [...profile.skills] : [],
});

const normalizeOptionalUrl = (value) => {
  const trimmedValue = value.trim();

  if (!trimmedValue) return "";
  if (/^https?:\/\//i.test(trimmedValue)) return trimmedValue;

  return `https://${trimmedValue}`;
};

const formatActivityDate = (value) => {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

const ProfilePage = () => {
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("");
  const [avatarLoaded, setAvatarLoaded] = useState(false);
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);

  const applyProfile = useCallback((response) => {
    const normalizedProfile = normalizeProfile(response);

    setProfile(normalizedProfile);
    setFormData(toFormData(normalizedProfile));
    return normalizedProfile;
  }, []);

  const fetchProfile = useCallback(
    async ({ showLoader = true, fatal = true } = {}) => {
      try {
        if (showLoader) setLoading(true);
        if (fatal) setError("");

        const response = await profileService.getProfile();
        return applyProfile(response);
      } catch (fetchError) {
        console.error("Failed to fetch profile:", fetchError);

        if (fatal) {
          setError(
            fetchError?.response?.data?.message ||
              fetchError?.message ||
              "Could not retrieve your profile. Please try again."
          );
        }

        return null;
      } finally {
        if (showLoader) setLoading(false);
      }
    },
    [applyProfile]
  );

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  const avatarSource = avatarPreview || profile?.avatar || "";

  useEffect(() => {
    setAvatarLoaded(false);
    setAvatarLoadFailed(false);
  }, [avatarSource]);

  const completionScore = useMemo(() => {
    const backendScore = Number(profile?.completionScore || 0);
    if (backendScore > 0) return Math.min(backendScore, 100);

    const completionFields = [
      profile?.fullName,
      profile?.headline,
      profile?.phone,
      profile?.location,
      profile?.website,
      profile?.linkedin,
      profile?.github,
      profile?.bio,
      profile?.avatar,
      profile?.skills?.length,
    ];

    const completed = completionFields.filter(Boolean).length;
    return Math.round((completed / completionFields.length) * 100);
  }, [profile]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setActionError("");
    setSuccessMessage("");
  };

  const startEditing = () => {
    setFormData(toFormData(profile));
    setFormErrors({});
    setSkillInput("");
    setActionError("");
    setSuccessMessage("");
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setFormData(toFormData(profile));
    setFormErrors({});
    setSkillInput("");
    setActionError("");
    setIsEditing(false);
  };

  const addSkill = () => {
    const newSkill = skillInput.trim().replace(/,$/, "");

    if (!newSkill) return;

    const alreadyExists = formData.skills.some(
      (skill) => skill.toLowerCase() === newSkill.toLowerCase()
    );

    if (alreadyExists) {
      setFormErrors((previous) => ({
        ...previous,
        skills: "This skill has already been added.",
      }));
      return;
    }

    setFormData((previous) => ({
      ...previous,
      skills: [...previous.skills, newSkill],
    }));
    setSkillInput("");
    setFormErrors((previous) => ({ ...previous, skills: "" }));
  };

  const removeSkill = (skillToRemove) => {
    setFormData((previous) => ({
      ...previous,
      skills: previous.skills.filter((skill) => skill !== skillToRemove),
    }));
  };

  const handleSkillKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill();
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (
      formData.phone.trim() &&
      !/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,18}$/.test(formData.phone.trim())
    ) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    const urls = ["website", "linkedin", "github"];
    urls.forEach((field) => {
      const value = formData[field].trim();
      if (!value) return;

      try {
        new URL(normalizeOptionalUrl(value));
      } catch {
        nextErrors[field] = "Enter a valid URL.";
      }
    });

    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const normalizedWebsite = normalizeOptionalUrl(formData.website);
    const normalizedLinkedin = normalizeOptionalUrl(formData.linkedin);
    const normalizedGithub = normalizeOptionalUrl(formData.github);
    const normalizedSkills = formData.skills
      .map((skill) => skill.trim())
      .filter(Boolean);

    /*
      Your User records use `phoneNumber` and a nested `profile` object.
      Flat aliases are also included for compatibility with older controllers.
    */
    const payload = {
      name: formData.fullName.trim(),
      phoneNumber: formData.phone.trim(),
      phone: formData.phone.trim(),

      profile: {
        headline: formData.headline.trim(),
        bio: formData.bio.trim(),
        location: formData.location.trim(),
        website: normalizedWebsite,
        portfolio: normalizedWebsite,
        linkedin: normalizedLinkedin,
        github: normalizedGithub,
        skills: normalizedSkills,
        socialLinks: {
          portfolio: normalizedWebsite,
          linkedin: normalizedLinkedin,
          github: normalizedGithub,
        },
      },

      // Backward-compatible flat fields.
      headline: formData.headline.trim(),
      location: formData.location.trim(),
      website: normalizedWebsite,
      portfolio: normalizedWebsite,
      linkedin: normalizedLinkedin,
      github: normalizedGithub,
      bio: formData.bio.trim(),
      skills: normalizedSkills,
    };

    try {
      setSaving(true);
      setActionError("");
      setSuccessMessage("");

      await profileService.updateProfile(payload);

      // Read the saved MongoDB record back before reporting success.
      const refreshedResponse = await profileService.getProfile();
      const persistedProfile = normalizeProfile(refreshedResponse);

      const expectedProfile = {
        fullName: formData.fullName.trim(),
        headline: formData.headline.trim(),
        phone: formData.phone.trim(),
        location: formData.location.trim(),
        website: normalizedWebsite,
        linkedin: normalizedLinkedin,
        github: normalizedGithub,
        bio: formData.bio.trim(),
        skills: normalizedSkills,
      };

      const fieldsWerePersisted = [
        persistedProfile.fullName === expectedProfile.fullName,
        persistedProfile.headline === expectedProfile.headline,
        persistedProfile.phone === expectedProfile.phone,
        persistedProfile.location === expectedProfile.location,
        persistedProfile.website === expectedProfile.website,
        persistedProfile.linkedin === expectedProfile.linkedin,
        persistedProfile.github === expectedProfile.github,
        persistedProfile.bio === expectedProfile.bio,
        JSON.stringify(persistedProfile.skills) ===
          JSON.stringify(expectedProfile.skills),
      ].every(Boolean);

      if (!fieldsWerePersisted) {
        setProfile({
          ...persistedProfile,
          ...expectedProfile,
          avatar: persistedProfile.avatar || profile?.avatar || "",
        });
        setFormData({
          ...EMPTY_FORM,
          ...expectedProfile,
          email: persistedProfile.email || formData.email,
        });
        setIsEditing(true);
        setActionError(
          "The server returned success, but the updated profile fields were not saved. Update the backend updateAccount controller to persist phoneNumber and profile fields."
        );
        return;
      }

      setProfile(persistedProfile);
      setFormData(toFormData(persistedProfile));
      setIsEditing(false);
      setSuccessMessage("Profile updated successfully.");
    } catch (saveError) {
      console.error("Failed to update profile:", saveError);
      setActionError(
        saveError?.response?.data?.message ||
          saveError?.message ||
          "Profile could not be updated. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setActionError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setActionError("Avatar image must be smaller than 5 MB.");
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setAvatarPreview(localPreview);

    try {
      setAvatarUploading(true);
      setActionError("");
      setSuccessMessage("");

      const uploadResponse = await profileService.uploadAvatar(file);
      let uploadedAvatar = normalizeProfile(uploadResponse)?.avatar;

      // Some upload endpoints return only a success message. In that case,
      // read only the avatar from the refreshed profile and preserve all
      // locally edited profile fields.
      if (!uploadedAvatar) {
        try {
          const refreshedResponse = await profileService.getProfile();
          uploadedAvatar = normalizeProfile(refreshedResponse)?.avatar;
        } catch (refreshError) {
          console.error("Could not refresh uploaded avatar:", refreshError);
        }
      }

      if (uploadedAvatar) {
        setProfile((previous) => ({
          ...previous,
          avatar: uploadedAvatar,
        }));
      }

      setSuccessMessage("Profile photo updated successfully.");
    } catch (uploadError) {
      console.error("Avatar upload failed:", uploadError);
      setActionError(
        uploadError?.response?.data?.message ||
          uploadError?.message ||
          "Profile photo upload failed. Please try again."
      );
    } finally {
      setAvatarUploading(false);
      setAvatarPreview("");
    }
  };

  if (loading) return <PageLoader />;

  if (error) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-md items-center px-4">
        <Card className="w-full border-destructive/20 bg-destructive/5 p-8 text-center">
          <AlertCircle className="mx-auto h-9 w-9 text-destructive" />
          <h2 className="mt-4 text-lg font-semibold">Unable to load profile</h2>
          <p className="mt-2 text-sm text-muted-foreground">{error}</p>
          <Button
            type="button"
            variant="outline"
            className="mt-5"
            onClick={() => fetchProfile()}
          >
            Try Again
          </Button>
        </Card>
      </div>
    );
  }

  const profileInitials = (profile?.fullName || "User")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const stats = [
    {
      label: "Resumes",
      value: profile?.stats?.resumes ?? profile?.stats?.totalResumes ?? 0,
      icon: FileText,
    },
    {
      label: "Applications",
      value:
        profile?.stats?.applications ?? profile?.stats?.totalApplications ?? 0,
      icon: Briefcase,
    },
    {
      label: "Average ATS",
      value: `${profile?.stats?.avgATS ?? profile?.stats?.averageATS ?? 0}%`,
      icon: Award,
    },
    {
      label: "Current Plan",
      value: profile?.subscription?.plan || profile?.subscription?.name || "Free",
      icon: Crown,
      capitalize: true,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pt-0 pb-5 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your professional information, skills, and public links.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {isEditing ? (
            <>
              <Button
                type="button"
                variant="outline"
                onClick={cancelEditing}
                disabled={saving}
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button
                type="submit"
                form="profile-form"
                disabled={saving}
              >
                {saving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </>
          ) : (
            <Button type="button" onClick={startEditing}>
              <Edit3 className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      {actionError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <Card className="overflow-hidden border-muted/70">
        <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent px-5 py-6 sm:px-7">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
            <div className="relative h-28 w-28 shrink-0 sm:h-32 sm:w-32">
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center rounded-full border-4 border-background bg-primary/10 text-2xl font-bold text-primary shadow-md sm:text-3xl"
              >
                {profileInitials || "U"}
              </div>

              {avatarSource && !avatarLoadFailed && (
                <img
                  src={avatarSource}
                  alt=""
                  decoding="async"
                  onLoad={() => setAvatarLoaded(true)}
                  onError={() => {
                    setAvatarLoaded(false);
                    setAvatarLoadFailed(true);
                  }}
                  className={`absolute inset-0 h-full w-full rounded-full border-4 border-background bg-muted object-cover shadow-md transition-opacity duration-200 ${
                    avatarLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}

              <button
                type="button"
                aria-label="Upload profile photo"
                title="Upload profile photo"
                disabled={avatarUploading}
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-1 right-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {avatarUploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleAvatarUpload}
                disabled={avatarUploading}
              />
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <h2 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">
                {profile?.fullName || "Complete your profile"}
              </h2>
              <p className="mt-1 text-sm font-medium text-muted-foreground sm:text-base">
                {profile?.headline || "Add a professional headline"}
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground sm:justify-start">
                {profile?.email && (
                  <span className="flex min-w-0 items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </span>
                )}
                {profile?.phone && (
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0" />
                    {profile.phone}
                  </span>
                )}
                {profile?.location && (
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0" />
                    {profile.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => {
          const StatIcon = stat.icon;

          return (
            <Card
              key={stat.label}
              className="flex min-w-0 items-center gap-3 border-muted/70 p-4 sm:p-5"
            >
              <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                <StatIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p
                  className={`truncate text-xl font-bold tracking-tight sm:text-2xl ${
                    stat.capitalize ? "capitalize" : ""
                  }`}
                >
                  {stat.value}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      <form id="profile-form" onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card className="border-muted/70 p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="text-lg font-semibold">Personal Information</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Basic information shown across your account and resume tools.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="mb-2 flex items-center gap-2 text-sm font-medium"
                >
                  <User className="h-4 w-4 text-muted-foreground" />
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={!isEditing || saving}
                  placeholder="Enter your full name"
                  className={inputClassName}
                  aria-invalid={Boolean(formErrors.fullName)}
                />
                {formErrors.fullName && (
                  <p className="mt-1.5 text-xs text-destructive">
                    {formErrors.fullName}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="headline"
                  className="mb-2 block text-sm font-medium"
                >
                  Professional Headline
                </label>
                <input
                  id="headline"
                  name="headline"
                  type="text"
                  value={formData.headline}
                  onChange={handleChange}
                  disabled={!isEditing || saving}
                  placeholder="e.g. MERN Stack Developer"
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 flex items-center gap-2 text-sm font-medium"
                >
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  disabled
                  className={inputClassName}
                  title="Email is managed from your account authentication settings."
                />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Email is managed through account settings.
                </p>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 flex items-center gap-2 text-sm font-medium"
                >
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing || saving}
                  placeholder="+91 98765 43210"
                  className={inputClassName}
                  aria-invalid={Boolean(formErrors.phone)}
                />
                {formErrors.phone && (
                  <p className="mt-1.5 text-xs text-destructive">
                    {formErrors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="location"
                  className="mb-2 flex items-center gap-2 text-sm font-medium"
                >
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  Location
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  autoComplete="address-level2"
                  value={formData.location}
                  onChange={handleChange}
                  disabled={!isEditing || saving}
                  placeholder="Vadodara, Gujarat, India"
                  className={inputClassName}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="bio"
                  className="mb-2 block text-sm font-medium"
                >
                  Professional Bio
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  disabled={!isEditing || saving}
                  placeholder="Write a short professional introduction..."
                  className={textareaClassName}
                  maxLength={1000}
                />
                <div className="mt-1.5 text-right text-xs text-muted-foreground">
                  {formData.bio.length}/1000
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="border-muted/70 p-5 sm:p-6">
              <h2 className="text-lg font-semibold">Links</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Add your portfolio and professional profiles.
              </p>

              <div className="mt-5 space-y-5">
                <div>
                  <label
                    htmlFor="website"
                    className="mb-2 flex items-center gap-2 text-sm font-medium"
                  >
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    Website
                  </label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    inputMode="url"
                    value={formData.website}
                    onChange={handleChange}
                    disabled={!isEditing || saving}
                    placeholder="https://yourportfolio.com"
                    className={inputClassName}
                    aria-invalid={Boolean(formErrors.website)}
                  />
                  {formErrors.website && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {formErrors.website}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="linkedin"
                    className="mb-2 flex items-center gap-2 text-sm font-medium"
                  >
                    <FaLinkedin className="h-4 w-4 text-muted-foreground" />
                    LinkedIn
                  </label>
                  <input
                    id="linkedin"
                    name="linkedin"
                    type="text"
                    inputMode="url"
                    value={formData.linkedin}
                    onChange={handleChange}
                    disabled={!isEditing || saving}
                    placeholder="linkedin.com/in/username"
                    className={inputClassName}
                    aria-invalid={Boolean(formErrors.linkedin)}
                  />
                  {formErrors.linkedin && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {formErrors.linkedin}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="github"
                    className="mb-2 flex items-center gap-2 text-sm font-medium"
                  >
                    <FaGithub className="h-4 w-4 text-muted-foreground" />
                    GitHub
                  </label>
                  <input
                    id="github"
                    name="github"
                    type="text"
                    inputMode="url"
                    value={formData.github}
                    onChange={handleChange}
                    disabled={!isEditing || saving}
                    placeholder="github.com/username"
                    className={inputClassName}
                    aria-invalid={Boolean(formErrors.github)}
                  />
                  {formErrors.github && (
                    <p className="mt-1.5 text-xs text-destructive">
                      {formErrors.github}
                    </p>
                  )}
                </div>
              </div>
            </Card>

            <Card className="border-muted/70 p-5 sm:p-6">
              <h2 className="text-lg font-semibold">Skills</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Press Enter or comma to add a skill.
              </p>

              <div className="mt-5 flex gap-2">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(event) => {
                    setSkillInput(event.target.value);
                    setFormErrors((previous) => ({
                      ...previous,
                      skills: "",
                    }));
                  }}
                  onKeyDown={handleSkillKeyDown}
                  disabled={!isEditing || saving}
                  placeholder="e.g. React.js"
                  className={inputClassName}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={addSkill}
                  disabled={!isEditing || saving || !skillInput.trim()}
                  aria-label="Add skill"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {formErrors.skills && (
                <p className="mt-1.5 text-xs text-destructive">
                  {formErrors.skills}
                </p>
              )}

              <div className="mt-4 flex min-h-10 flex-wrap gap-2">
                {formData.skills.length > 0 ? (
                  formData.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-primary/30 dark:bg-primary/15 dark:text-slate-100"
                    >
                      {skill}
                      {isEditing && (
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="rounded-full p-0.5 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                          aria-label={`Remove ${skill}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No skills added yet.
                  </p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </form>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-muted/70 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">Profile Completion</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Add more information to improve your profile.
              </p>
            </div>
            <span className="text-2xl font-bold">{completionScore}%</span>
          </div>

          <div
            className="mt-5 h-2.5 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuenow={completionScore}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${completionScore}%` }}
            />
          </div>
        </Card>

        <Card className="border-muted/70 p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Public Profiles</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Open the links currently visible on your profile.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {profile?.website && (
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition hover:border-primary hover:text-primary"
              >
                <Globe className="h-4 w-4" />
                Website
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition hover:border-primary hover:text-primary"
              >
                <FaLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
            )}
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition hover:border-primary hover:text-primary"
              >
                <FaGithub className="h-4 w-4" />
                GitHub
              </a>
            )}

            {!profile?.website && !profile?.linkedin && !profile?.github && (
              <p className="text-sm text-muted-foreground">
                No public links added yet.
              </p>
            )}
          </div>
        </Card>
      </div>

      <Card className="border-muted/70 p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Your latest resume and job-matching activity.
        </p>

        <div className="mt-6 space-y-5 border-l border-border pl-5">
          {profile?.activities?.length > 0 ? (
            profile.activities.map((activity, index) => (
              <div
                key={activity?._id || activity?.id || `${activity?.title}-${index}`}
                className="relative"
              >
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary" />
                <h3 className="text-sm font-semibold">
                  {activity?.title || "Profile activity"}
                </h3>
                {activity?.description && (
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {activity.description}
                  </p>
                )}
                {(activity?.date || activity?.createdAt) && (
                  <time className="mt-1.5 block text-xs text-muted-foreground">
                    {formatActivityDate(activity.date || activity.createdAt)}
                  </time>
                )}
              </div>
            ))
          ) : (
            <div className="relative">
              <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                No recent activity is available.
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
