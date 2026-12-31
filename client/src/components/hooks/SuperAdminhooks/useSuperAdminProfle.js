import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";

export const useSuperAdminProfile = (api, user, setUser) => {

  const [form, setForm] = useState({ name: "", email: "" });
  const [mode, setMode] = useState("details");
  const [savedProfile, setSavedProfile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(0);

  // FETCH PROFILE
  const fetchProfile = useCallback(async () => {
    try {
      const res = await api.get("/profile/me");
      setSavedProfile(res.data.user);
      setUser(res.data.user);
    } catch (err) {
      toast.error("Failed to load profile");
    }
  }, [api, setUser]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // PREFILL
  useEffect(() => {
    if (savedProfile) {
      setForm({
        name: savedProfile.name || "",
        email: savedProfile.email || "",
      });
    }
  }, [savedProfile]);

  // INPUT
  const handleOnchange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SAVE
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/profile/update", form);

      setSavedProfile(res.data.user);
      setUser(res.data.user);

      toast.success("Profile updated");
      setMode("details");
    } catch {
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  // UPLOAD
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("photo", file);

      await api.post("/profile/upload-photo", fd);

      fetchProfile();
      toast.success("Photo uploaded");
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
      setFileInputKey((prev) => prev + 1);
    }
  };

  // COMPLETENESS
  const completeness = savedProfile
    ? Math.round(
        ([savedProfile.name, savedProfile.email, savedProfile.profilePhoto]
          .filter(Boolean).length /
          3) *
          100
      )
    : 0;

  return {
    mode,
    savedProfile,
    form,
    uploading,
    loading,
    fileInputKey,
    completeness,
    setMode,
    handleOnchange,
    handleSave,
    handleFileUpload,
  };
};