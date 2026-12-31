export const canManageJob = (req, res, next) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // allow superadmin always
  if (user.role === "superadmin") {
    return next();
  }

  // allow employer only (ownership will be checked in controller)
  if (user.role === "employer") {
    return next();
  }

  return res.status(403).json({ message: "Not allowed" });
};

