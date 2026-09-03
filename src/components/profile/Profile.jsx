import { useState } from "react";
import { useApp } from "../../context/AppProvider";
import { toast } from "sonner";
import {
  Eye,
  EyeOff,
  Pencil,
  Check,
  X,
} from "lucide-react";

const Profile = () => {
  const {
    user,
    authLoading,

    changePassword,

    updateProfile,
    userGet,

    updateAvatar,
    deleteAvatar,

    updateBanner,
    deleteBanner,

    logout,
    logoutAll,
    deactivateAccount,
    deleteAccount,
  } = useApp();

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [showPasswordModal, setShowPasswordModal] =
    useState(false);

  const [passwordLoading, setPasswordLoading] =
    useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [editingField, setEditingField] =
    useState(null);

  const [profileLoading, setProfileLoading] =
    useState(false);

  const [profileData, setProfileData] = useState({
    name: "",
    bio: "",
    nativeLanguage: "",
    learningLevel: "",
  });

  const [avatarLoading, setAvatarLoading] =
    useState(false);

  const [bannerLoading, setBannerLoading] =
    useState(false);

  const [avatarInputKey, setAvatarInputKey] =
    useState(0);

  const [bannerInputKey, setBannerInputKey] =
    useState(0);

  const [confirmAction, setConfirmAction] =
    useState(null);

  const [actionLoading, setActionLoading] =
    useState(false);

  const openProfileEdit = (field) => {
    setProfileData({
      name: user.name || "",
      bio: user.bio || "",
      nativeLanguage:
        user.nativeLanguage || "en",
      learningLevel:
        user.learningLevel || "beginner",
    });

    setEditingField(field);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const cancelProfileEdit = () => {
    if (profileLoading) return;

    setEditingField(null);
  };

  const handleProfileUpdate = async () => {
    if (profileLoading) return;

    if (!profileData.name.trim()) {
      toast.error("Name is required.");
      return;
    }

    if (!profileData.bio.trim()) {
      toast.error("Bio is required.");
      return;
    }

    if (!profileData.nativeLanguage) {
      toast.error("Native language is required.");
      return;
    }

    if (!profileData.learningLevel) {
      toast.error("Learning level is required.");
      return;
    }

    try {
      setProfileLoading(true);

      await updateProfile({
        name: profileData.name.trim(),
        bio: profileData.bio.trim(),
        nativeLanguage: profileData.nativeLanguage,
        learningLevel: profileData.learningLevel,
      });

      await userGet();

      setEditingField(null);

      toast.success("Profile updated successfully.");
    } catch (error) {
toast.error(
        error.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openPasswordModal = () => {
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);

    setShowPasswordModal(true);
  };

  const closePasswordModal = () => {
    if (passwordLoading) return;

    setShowPasswordModal(false);

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      toast.error("Please fill all password fields.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      toast.error(
        "New password must be at least 8 characters."
      );
      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      toast.error(
        "New password and confirm password do not match."
      );
      return;
    }

    if (
      passwordData.currentPassword ===
      passwordData.newPassword
    ) {
      toast.error(
        "New password must be different from current password."
      );
      return;
    }

    try {
      setPasswordLoading(true);

      await changePassword({
        currentPassword:
          passwordData.currentPassword,

        newPassword:
          passwordData.newPassword,

        confirmPassword:
          passwordData.confirmPassword,
      });

      toast.success("Password changed successfully.");

      closePasswordModal();
    } catch (error) {
toast.error(
        error.response?.data?.message ||
          "Failed to change password."
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      setAvatarInputKey((prev) => prev + 1);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Avatar image must be less than 5MB.");
      setAvatarInputKey((prev) => prev + 1);
      return;
    }

    try {
      setAvatarLoading(true);

      await updateAvatar(file);

      await userGet();

      toast.success("Profile picture updated successfully.");
    } catch (error) {
toast.error(
        error.response?.data?.message ||
          "Failed to update profile picture."
      );
    } finally {
      setAvatarLoading(false);
      setAvatarInputKey((prev) => prev + 1);
    }
  };

  const handleBannerChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      setBannerInputKey((prev) => prev + 1);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Banner image must be less than 10MB.");
      setBannerInputKey((prev) => prev + 1);
      return;
    }

    try {
      setBannerLoading(true);

      await updateBanner(file);

      await userGet();

      toast.success("Banner updated successfully.");
    } catch (error) {
toast.error(
        error.response?.data?.message ||
          "Failed to update banner."
      );
    } finally {
      setBannerLoading(false);
      setBannerInputKey((prev) => prev + 1);
    }
  };

  const handleConfirmAction = async () => {
    if (!confirmAction) return;

    try {
      setActionLoading(true);

      if (confirmAction === "logout") {
        await logout();
      }

      if (confirmAction === "logoutAll") {
        await logoutAll();
      }

      if (confirmAction === "deactivate") {
        await deactivateAccount();
      }

      if (confirmAction === "delete") {
        await deleteAccount();
      }

      if (confirmAction === "deleteAvatar") {
        await deleteAvatar();

        await userGet();

        toast.success("Profile picture deleted successfully.");
      }

      if (confirmAction === "deleteBanner") {
        await deleteBanner();

        await userGet();

        toast.success("Banner deleted successfully.");
      }

      setConfirmAction(null);
    } catch (error) {
toast.error(
        error.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setActionLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">
          Loading profile...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">
          Please login first.
        </p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gray-50 dark:bg-black text-black dark:text-white"
    >
      <div className="max-w-4xl mx-auto px-4 py-8">

        

        <div className="relative">

          <img
            src={user.banner}
            alt="Profile banner"
            className="w-full h-56 object-cover rounded-2xl"
          />

          

          <div
            className="absolute top-4 right-4 flex gap-2"
          >

            

            <label
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/60 text-white cursor-pointer hover:bg-black/80 transition"
              title="Change banner"
            >

              <Pencil size={16} />

              <span className="text-sm hidden sm:block">
                {bannerLoading
                  ? "Uploading..."
                  : "Change Banner"}
              </span>

              <input
                key={bannerInputKey}
                type="file"
                accept="image/*"
                onChange={handleBannerChange}
                disabled={bannerLoading}
                className="hidden"
              />

            </label>

            

            <button
              type="button"
              disabled={
                bannerLoading ||
                actionLoading
              }
              onClick={() =>
                setConfirmAction("deleteBanner")
              }
              className="px-3 py-2 rounded-lg bg-red-600/90 text-white hover:bg-red-700 transition disabled:opacity-50"
              title="Delete banner"
            >
              Delete
            </button>

          </div>

          

          <div className="absolute -bottom-16 left-8">

            <div className="relative">

              <img
                src={user.avatar}
                alt={`${user.name}'s avatar`}
                className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-black shadow-lg"
              />

              

              <label
                className="absolute bottom-1 right-1 flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white cursor-pointer hover:bg-blue-700 border-2 border-white dark:border-black transition"
                title="Change profile picture"
              >

                {avatarLoading ? (
                  <span className="text-xs">
                    ...
                  </span>
                ) : (
                  <Pencil size={16} />
                )}

                <input
                  key={avatarInputKey}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  disabled={avatarLoading}
                  className="hidden"
                />

              </label>

              

              <button
                type="button"
                disabled={
                  avatarLoading ||
                  actionLoading
                }
                onClick={() =>
                  setConfirmAction("deleteAvatar")
                }
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-red-600 dark:text-red-400 hover:underline disabled:opacity-50"
              >
                Delete photo
              </button>

            </div>

          </div>

        </div>

        

        <div className="pt-20 px-2">

          

          <div className="flex items-start justify-between gap-4">

            <div className="flex-1">

              

              {editingField === "name" ? (

                <div className="flex items-center gap-2 max-w-md">

                  <input
                    type="text"
                    name="name"
                    value={profileData.name}
                    onChange={handleProfileChange}
                    disabled={profileLoading}
                    autoFocus
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <button
                    type="button"
                    onClick={handleProfileUpdate}
                    disabled={profileLoading}
                    className="p-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    <Check size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={cancelProfileEdit}
                    disabled={profileLoading}
                    className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-50"
                  >
                    <X size={18} />
                  </button>

                </div>

              ) : (

                <div className="flex items-center gap-2">

                  <h1 className="text-3xl font-bold">
                    {user.name}
                  </h1>

                  <button
                    type="button"
                    onClick={() =>
                      openProfileEdit("name")
                    }
                    className="p-2 rounded-full text-gray-500 hover:text-blue-600 hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    title="Edit name"
                  >
                    <Pencil size={17} />
                  </button>

                </div>

              )}

              

              <p className="text-gray-500 dark:text-gray-400 mt-1">
                {user.email}
              </p>

            </div>

            

            <span
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-gray-200 dark:bg-gray-800 capitalize"
            >
              {user.plan}
            </span>

          </div>

          

          <div className="mt-6">

            {editingField === "bio" ? (

              <div>

                <textarea
                  name="bio"
                  value={profileData.bio}
                  onChange={handleProfileChange}
                  disabled={profileLoading}
                  autoFocus
                  rows={4}
                  maxLength={300}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 outline-none resize-none focus:ring-2 focus:ring-blue-500"
                />

                <div className="flex items-center justify-between mt-2">

                  <p className="text-xs text-gray-500">
                    {profileData.bio.length}/300
                  </p>

                  <div className="flex gap-2">

                    <button
                      type="button"
                      onClick={cancelProfileEdit}
                      disabled={profileLoading}
                      className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-50"
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={handleProfileUpdate}
                      disabled={profileLoading}
                      className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      {profileLoading
                        ? "Saving..."
                        : "Save Bio"}
                    </button>

                  </div>

                </div>

              </div>

            ) : (

              <div className="flex items-start gap-2">

                <p className="flex-1 text-gray-700 dark:text-gray-300">
                  {user.bio}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    openProfileEdit("bio")
                  }
                  className="p-2 rounded-full text-gray-500 hover:text-blue-600 hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                  title="Edit bio"
                >
                  <Pencil size={17} />
                </button>

              </div>

            )}

          </div>

          

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

            

            <div
              className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
            >

              <div className="flex items-center justify-between">

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Learning Level
                </p>

                {editingField !== "learningLevel" && (
                  <button
                    type="button"
                    onClick={() =>
                      openProfileEdit(
                        "learningLevel"
                      )
                    }
                    className="p-2 rounded-full text-gray-500 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    title="Edit learning level"
                  >
                    <Pencil size={16} />
                  </button>
                )}

              </div>

              {editingField === "learningLevel" ? (

                <div className="flex items-center gap-2 mt-2">

                  <select
                    name="learningLevel"
                    value={profileData.learningLevel}
                    onChange={handleProfileChange}
                    disabled={profileLoading}
                    autoFocus
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
                  >

                    <option value="beginner">
                      Beginner
                    </option>

                    <option value="intermediate">
                      Intermediate
                    </option>

                    <option value="advanced">
                      Advanced
                    </option>

                  </select>

                  <button
                    type="button"
                    onClick={handleProfileUpdate}
                    disabled={profileLoading}
                    className="p-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    <Check size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={cancelProfileEdit}
                    disabled={profileLoading}
                    className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-50"
                  >
                    <X size={18} />
                  </button>

                </div>

              ) : (

                <p className="mt-1 font-semibold capitalize">
                  {user.learningLevel}
                </p>

              )}

            </div>

            

            <div
              className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
            >

              <div className="flex items-center justify-between">

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Native Language
                </p>

                {editingField !== "nativeLanguage" && (
                  <button
                    type="button"
                    onClick={() =>
                      openProfileEdit(
                        "nativeLanguage"
                      )
                    }
                    className="p-2 rounded-full text-gray-500 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    title="Edit native language"
                  >
                    <Pencil size={16} />
                  </button>
                )}

              </div>

              {editingField === "nativeLanguage" ? (

                <div className="flex items-center gap-2 mt-2">

                  <select
                    name="nativeLanguage"
                    value={profileData.nativeLanguage}
                    onChange={handleProfileChange}
                    disabled={profileLoading}
                    autoFocus
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
                  >

                    <option value="en">
                      English
                    </option>

                    <option value="hi">
                      Hindi
                    </option>

                    <option value="es">
                      Spanish
                    </option>

                    <option value="fr">
                      French
                    </option>

                    <option value="de">
                      German
                    </option>

                    <option value="zh">
                      Chinese
                    </option>

                    <option value="ja">
                      Japanese
                    </option>

                    <option value="ko">
                      Korean
                    </option>

                    <option value="pt">
                      Portuguese
                    </option>

                    <option value="ar">
                      Arabic
                    </option>

                  </select>

                  <button
                    type="button"
                    onClick={handleProfileUpdate}
                    disabled={profileLoading}
                    className="p-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    <Check size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={cancelProfileEdit}
                    disabled={profileLoading}
                    className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-50"
                  >
                    <X size={18} />
                  </button>

                </div>

              ) : (

                <p className="mt-1 font-semibold">
                  {user.nativeLanguage}
                </p>

              )}

            </div>

            

            <div
              className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
            >

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Account Status
              </p>

              <p className="mt-1 font-semibold">
                {user.isActive
                  ? "Active"
                  : "Inactive"}
              </p>

            </div>

            

            <div
              className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
            >

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Email Verification
              </p>

              <p className="mt-1 font-semibold">
                {user.verified
                  ? "Verified"
                  : "Not Verified"}
              </p>

            </div>

          </div>

          

          <div
            className="mt-8 p-6 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
          >

            <h2 className="text-xl font-semibold">
              Security
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Manage your password and active sessions.
            </p>

            

            <div className="mt-6">

              <button
                type="button"
                onClick={openPasswordModal}
                className="px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Change Password
              </button>

            </div>

            

            <div
              className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800"
            >

              <h3 className="font-semibold">
                Sessions
              </h3>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Sign out from your account.
              </p>

              <div className="flex flex-wrap gap-3 mt-4">

                

                <button
                  type="button"
                  onClick={() =>
                    setConfirmAction("logout")
                  }
                  className="px-5 py-2.5 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition"
                >
                  Logout
                </button>

                

                <button
                  type="button"
                  onClick={() =>
                    setConfirmAction("logoutAll")
                  }
                  className="px-5 py-2.5 rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition"
                >
                  Logout All Devices
                </button>

              </div>

            </div>

          </div>

          

          <div
            className="mt-8 p-6 rounded-xl border border-red-300 dark:border-red-900"
          >

            <h2 className="text-xl font-semibold text-red-600">
              Danger Zone
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              These actions can affect your account permanently.
            </p>

            <div className="mt-6 space-y-5">

              

              <div
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >

                <div>

                  <h3 className="font-semibold">
                    Deactivate Account
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Temporarily disable your account.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    setConfirmAction("deactivate")
                  }
                  className="px-5 py-2.5 rounded-lg border border-red-500 text-red-600 hover:bg-red-50 dark:hover:bg-red-950 transition"
                >
                  Deactivate
                </button>

              </div>

              

              <div
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-5 border-t border-red-200 dark:border-red-900"
              >

                <div>

                  <h3 className="font-semibold">
                    Delete Account
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Permanently delete your account and data.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    setConfirmAction("delete")
                  }
                  className="px-5 py-2.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                >
                  Delete Account
                </button>

              </div>

            </div>

          </div>

        </div>
      </div>

      

      {showPasswordModal && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
        >

          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl p-6"
          >

            

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-xl font-bold">
                  Change Password
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Update your account password.
                </p>

              </div>

              <button
                type="button"
                disabled={passwordLoading}
                onClick={closePasswordModal}
                className="text-gray-500 hover:text-black dark:hover:text-white transition disabled:opacity-50"
              >
                ✕
              </button>

            </div>

            

            <form
              onSubmit={handleChangePassword}
              className="mt-6 space-y-4"
            >

              

              <div>

                <label className="block text-sm font-medium mb-2">
                  Current Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showCurrentPassword
                        ? "text"
                        : "password"
                    }
                    name="currentPassword"
                    placeholder="Enter current password"
                    value={
                      passwordData.currentPassword
                    }
                    onChange={handlePasswordChange}
                    disabled={passwordLoading}
                    className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  />

                  <button
                    type="button"
                    disabled={passwordLoading}
                    onClick={() =>
                      setShowCurrentPassword(
                        !showCurrentPassword
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 dark:hover:text-white"
                  >
                    {showCurrentPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>

                </div>

              </div>

              

              <div>

                <label className="block text-sm font-medium mb-2">
                  New Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showNewPassword
                        ? "text"
                        : "password"
                    }
                    name="newPassword"
                    placeholder="Enter new password"
                    value={
                      passwordData.newPassword
                    }
                    onChange={handlePasswordChange}
                    disabled={passwordLoading}
                    className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  />

                  <button
                    type="button"
                    disabled={passwordLoading}
                    onClick={() =>
                      setShowNewPassword(
                        !showNewPassword
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 dark:hover:text-white"
                  >
                    {showNewPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>

                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Password must be at least 8 characters.
                </p>

              </div>

              

              <div>

                <label className="block text-sm font-medium mb-2">
                  Confirm New Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    name="confirmPassword"
                    placeholder="Confirm new password"
                    value={
                      passwordData.confirmPassword
                    }
                    onChange={handlePasswordChange}
                    disabled={passwordLoading}
                    className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  />

                  <button
                    type="button"
                    disabled={passwordLoading}
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 dark:hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>

                </div>

              </div>

              

              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  disabled={passwordLoading}
                  onClick={closePasswordModal}
                  className="px-5 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {passwordLoading
                    ? "Updating..."
                    : "Update Password"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      

      {confirmAction && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
        >

          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl p-6"
          >

            

            <h2 className="text-xl font-bold">

              {confirmAction === "logout" &&
                "Logout?"}

              {confirmAction === "logoutAll" &&
                "Logout from all devices?"}

              {confirmAction === "deactivate" &&
                "Deactivate account?"}

              {confirmAction === "delete" &&
                "Delete account permanently?"}

              {confirmAction === "deleteAvatar" &&
                "Delete profile picture?"}

              {confirmAction === "deleteBanner" &&
                "Delete banner?"}

            </h2>

            

            <p className="mt-3 text-gray-600 dark:text-gray-400">

              {confirmAction === "logout" &&
                "Are you sure you want to logout from this device?"}

              {confirmAction === "logoutAll" &&
                "You will be logged out from all devices where your account is currently signed in."}

              {confirmAction === "deactivate" &&
                "Your account will be deactivated. You will no longer be able to use the account until it is activated again."}

              {confirmAction === "delete" &&
                "This action is permanent. Your account and associated data will be permanently deleted."}

              {confirmAction === "deleteAvatar" &&
                "Are you sure you want to remove your current profile picture?"}

              {confirmAction === "deleteBanner" &&
                "Are you sure you want to remove your current profile banner?"}

            </p>

            

            <div className="flex justify-end gap-3 mt-6">

              <button
                type="button"
                disabled={actionLoading}
                onClick={() =>
                  setConfirmAction(null)
                }
                className="px-5 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={actionLoading}
                onClick={handleConfirmAction}
                className={`
                  px-5
                  py-2.5
                  rounded-lg
                  text-white
                  transition
                  disabled:opacity-50

                  ${
                    confirmAction === "delete" ||
                    confirmAction === "deactivate" ||
                    confirmAction === "deleteAvatar" ||
                    confirmAction === "deleteBanner"
                      ? "bg-red-600 hover:bg-red-700"
                      : confirmAction === "logoutAll"
                      ? "bg-orange-600 hover:bg-orange-700"
                      : "bg-gray-800 hover:bg-gray-700"
                  }
                `}
              >

                {actionLoading
                  ? "Processing..."
                  : confirmAction === "delete"
                  ? "Delete Account"
                  : confirmAction === "deactivate"
                  ? "Deactivate"
                  : confirmAction === "logoutAll"
                  ? "Logout All"
                  : confirmAction === "deleteAvatar"
                  ? "Delete Photo"
                  : confirmAction === "deleteBanner"
                  ? "Delete Banner"
                  : "Logout"}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Profile;
