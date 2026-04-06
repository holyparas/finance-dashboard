exports.createUserSchema = (req) => {
  let { email, password, status, role } = req.body;

  if (!email || typeof email !== "string") {
    return { error: "Email is required" };
  }

  if (!email.includes("@")) {
    return { error: "Invalid email format" };
  }

  if (!password || password.length < 6) {
    return { error: "Password must be at least 6 characters" };
  }

  if (!["viewer", "analyst", "admin"].includes(role.toLowerCase())) {
    return { error: "Invalid role provided" };
  }
  if (!["active", "inactive"].includes(status)) {
    return { error: "Invalid status provided" };
  }
  return { error: null };
};

exports.updateStatusSchema = (req) => {
  const { status } = req.body;
  if (status !== "active" && status !== "inactive") {
    return { error: "Invalid status provided" };
  }
  return { error: null };
};

exports.userIdParamSchema = (req) => {
  const { id } = req.params;
  if (isNaN(id)) {
    return { error: "Invalid id provided" };
  }
  return { error: null };
};
