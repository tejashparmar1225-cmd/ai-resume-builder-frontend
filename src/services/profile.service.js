// src/services/profile.service.js

import authApi from "@/api/auth.api";

/* ==========================
   PROFILE
========================== */

/**
 * Get Profile
 */
export const getProfile =
  async () => {
    return await authApi.getCurrentUser();
  };

/**
 * Update Profile
 */
export const updateProfile =
  async (profileData) => {
    return authApi.updateAccount( profileData );
  };

/**
 * Upload Avatar
 */
export const uploadAvatar =
  async (file) => {
    const formData =
      new FormData();

    formData.append(
      "avatar",
      file
    );

    return await authApi.uploadAvatar(
      formData
    );
  };

/**
 * Remove Avatar
 */
export const removeAvatar =
  async () => {
    return await authApi.removeAvatar();
  };

/**
 * Change Password
 */
export const changePassword =
  async (payload) => {
    return await authApi.changePassword(
      payload
    );
  };

/**
 * Update Account Settings
 */
export const updateSettings =
  async (settings) => {
    return await authApi.updateAccount(
      settings
    );
  };

/* ==========================
   SOCIAL LINKS
========================== */

/**
 * Build Social Links Object
 */
export const buildSocialLinks =
  ({
    github = "",
    linkedin = "",
    portfolio = "",
    twitter = "",
  } = {}) => {
    return {
      github,
      linkedin,
      portfolio,
      twitter,
    };
  };

/**
 * Extract Social Links
 */
export const extractSocialLinks =
  (profile = {}) => {
    const nestedProfile =
      profile.profile || {};

    const socialLinks =
      nestedProfile.socialLinks || {};

    return {
      github:
        profile.github ||
        nestedProfile.github ||
        socialLinks.github ||
        "",

      linkedin:
        profile.linkedin ||
        nestedProfile.linkedin ||
        socialLinks.linkedin ||
        "",

      portfolio:
        profile.portfolio ||
        profile.website ||
        nestedProfile.portfolio ||
        nestedProfile.website ||
        socialLinks.portfolio ||
        "",

      twitter:
        profile.twitter ||
        nestedProfile.twitter ||
        socialLinks.twitter ||
        "",
    };
  };
/* ==========================
   PROFILE COMPLETION
========================== */

export const calculateProfileCompletion =
  (profile = {}) => {
    const nestedProfile =
      profile.profile || {};

    const socialLinks =
      extractSocialLinks(profile);

    const fields = [
      profile.name,
      profile.email,
      profile.phone || profile.phoneNumber,
      profile.avatar,
      nestedProfile.headline || profile.headline,
      nestedProfile.bio || profile.bio,
      nestedProfile.location || profile.location,
      socialLinks.github,
      socialLinks.linkedin,
      socialLinks.portfolio,
    ];

    const completed =
      fields.filter(Boolean).length;

    return Math.round(
      (completed / fields.length) * 100
    );
  };

  
/* ==========================
   VALIDATION
========================== */

export const isProfileComplete =
  (profile = {}) => {
    return (
      calculateProfileCompletion(
        profile
      ) >= 80
    );
  };

/**
 * Profile Summary
 */
export const buildProfileSummary =
  (profile = {}) => {
    return {
      id:
        profile._id,

      name:
        profile.name,

      email:
        profile.email,

      avatar:
        profile.avatar,

      completion:
        calculateProfileCompletion(
          profile
        ),

      socialLinks:
        extractSocialLinks(
          profile
        ),
    };
  };

const profileService = {
  getProfile,
  updateProfile,

  uploadAvatar,
  removeAvatar,

  changePassword,
  updateSettings,

  buildSocialLinks,
  extractSocialLinks,

  calculateProfileCompletion,
  isProfileComplete,

  buildProfileSummary,
};

export default profileService;