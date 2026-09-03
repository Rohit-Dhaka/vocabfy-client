import { createContext, useContext, useEffect, useState } from "react";
import api, { setApiAccessToken } from "../config/api";

const UserContext = createContext();

export const AppProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // =========================================
  // GET CURRENT USER
  // =========================================

  const userGet = async () => {
    try {
      const response = await api.get("/user/profile");

      setUser(response.data.user);

      return response;
    } catch (error) {
      console.log(error);
      setUser(null);
      throw error;
    }
  };

  // =========================================
  // REFRESH ACCESS TOKEN
  // =========================================

  useEffect(() => {
    const getAccessToken = async () => {
      try {
        const response = await api.post("auth/refresh-token");

        const token = response.data.accessToken;

        setAccessToken(token);
        setApiAccessToken(token);

        await userGet();
      } catch (error) {
        console.log(error);
        setUser(null);
        setAccessToken(null);
        setApiAccessToken(null);
      } finally {
        setAuthLoading(false);
      }
    };

    getAccessToken();
  }, []);

  // =========================================
  // REGISTER
  // =========================================

  const register = async (data) => {
    try {
      const response = await api.post("auth/register", data);

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw error;
    }
  };

  // =========================================
  // EMAIL VERIFY
  // =========================================

  const emailVerify = async (data) => {
    try {
      const response = await api.post("auth/verify-email", data);

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw error;
    }
  };

  // =========================================
  // LOGIN
  // =========================================

  const login = async (data) => {
    try {
      const response = await api.post("auth/login", data);

      const token = response.data.accessToken;

      setAccessToken(token);
      setApiAccessToken(token);

      await userGet();

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw error;
    }
  };

  // =========================================
  // FORGOT PASSWORD
  // =========================================

  const forgotPassword = async (data) => {
    try {
      const response = await api.post(
        "auth/forgot-password/send-otp",
        data
      );

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw error;
    }
  };

  // =========================================
  // VERIFY OTP
  // =========================================

  const verifyOtp = async (data) => {
    try {
      const response = await api.post(
        "auth/forgot-password/verify-otp",
        data
      );

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw error;
    }
  };

  // =========================================
  // RESET PASSWORD
  // =========================================

  const resetPassword = async (data) => {
    try {
      const response = await api.post(
        "auth/forgot-password/reset-password",
        data
      );

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw error;
    }
  };

  // =========================================
  // LOGOUT
  // POST /api/auth/logout
  // =========================================

  const logout = async () => {
    try {
      const response = await api.post("auth/logout");

      // Clear frontend auth state
      setAccessToken(null);
      setApiAccessToken(null);
      setUser(null);

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);

      // Even if backend logout fails,
      // clear local auth state
      setAccessToken(null);
      setApiAccessToken(null);
      setUser(null);

      throw error;
    }
  };

  // =========================================
  // LOGOUT ALL DEVICES
  // POST /api/auth/logout-all
  // =========================================

  const logoutAll = async () => {
    try {
      const response = await api.post("auth/logout-all");

      // Clear frontend auth state
      setAccessToken(null);
      setApiAccessToken(null);
      setUser(null);

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);

      setAccessToken(null);
      setApiAccessToken(null);
      setUser(null);

      throw error;
    }
  };

  // =========================================
  // DEACTIVATE ACCOUNT
  // PATCH /api/user/deactivate
  // =========================================

  const deactivateAccount = async () => {
    try {
      const response = await api.patch("user/deactivate");

      // Account is no longer active/logged in
      setAccessToken(null);
      setApiAccessToken(null);
      setUser(null);

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw error;
    }
  };

  // =========================================
  // DELETE ACCOUNT
  // DELETE /api/user/delete-account
  // =========================================

  const deleteAccount = async () => {
    try {
      const response = await api.delete("user/delete-account");

      // Clear frontend auth state
      setAccessToken(null);
      setApiAccessToken(null);
      setUser(null);

      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw error;
    }
  };

  // =========================================
  // CHANGE PASSWORD
  // =========================================
  // Backend endpoint not provided yet.
  // Add it when you provide the API.

 const changePassword = async (data) => {
  try {
    const response = await api.post(
      "auth/change-password",
      data
    );

    return response;
  } catch (error) {
    console.log(error.response?.data?.message);
    throw error;
  }
};

const updateProfile = async (data) => {
  try {
    const response = await api.patch("user/profile", data);
    return response;
  } catch (error) {
    console.log(error.response?.data?.message);
    throw error;
  }
};

  // =========================================
  // PROVIDER
  // =========================================

  // =========================================
// UPDATE AVATAR
// =========================================

const updateAvatar = async (file) => {
  try {
    const formData = new FormData();

    formData.append("avatar", file);

    const response = await api.patch(
      "user/avatar",
      formData
    );

    return response;
  } catch (error) {
    console.log(error.response?.data?.message);
    throw error;
  }
};

// =========================================
// DELETE AVATAR
// =========================================

const deleteAvatar = async () => {
  try {
    const response = await api.delete(
      "user/avatar"
    );

    return response;
  } catch (error) {
    console.log(error.response?.data?.message);
    throw error;
  }
};

// =========================================
// UPDATE BANNER
// =========================================

const updateBanner = async (file) => {
  try {
    const formData = new FormData();

    formData.append("banner", file);

    const response = await api.patch(
      "user/banner",
      formData
    );

    return response;
  } catch (error) {
    console.log(error.response?.data?.message);
    throw error;
  }
};

// =========================================
// DELETE BANNER
// =========================================

const deleteBanner = async () => {
  try {
    const response = await api.delete(
      "user/banner"
    );

    return response;
  } catch (error) {
    console.log(error.response?.data?.message);
    throw error;
  }
};

  return (
    <UserContext.Provider
      value={{
        register,
        emailVerify,
        login,
        forgotPassword,
        verifyOtp,
        resetPassword,

        // User
        user,
        userGet,

        // Auth
        accessToken,
        authLoading,

        // Account actions
        changePassword,
        logout,
        logoutAll,
        deactivateAccount,
        deleteAccount,

         updateAvatar,
    deleteAvatar,

    updateBanner,
    deleteBanner,

        updateProfile
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useApp = () => {
  return useContext(UserContext);
};