exports.createRecordSchema = (req) => {
  const { amount, type, category, note } = req.body;

  // amount
  if (amount === undefined || isNaN(amount)) {
    return { error: "Amount must be a valid number" };
  }

  if (Number(amount) <= 0) {
    return { error: "Amount must be greater than 0" };
  }

  // type
  if (!["income", "expense"].includes(type)) {
    return { error: "Type must be 'income' or 'expense'" };
  }

  // category
  if (!category || typeof category !== "string") {
    return { error: "Category is required" };
  }

  // note (optional)
  if (note !== undefined && typeof note !== "string") {
    return { error: "Note must be a string" };
  }

  return { error: null };
};

exports.updateRecordSchema = (req) => {
  const { amount, type, category, note } = req.body;

  // amount
  if (amount !== undefined) {
    if (isNaN(amount) || Number(amount) <= 0) {
      return { error: "Amount must be a valid number > 0" };
    }
  }

  // type
  if (type !== undefined) {
    if (!["income", "expense"].includes(type)) {
      return { error: "Invalid type" };
    }
  }

  // category
  if (category !== undefined) {
    if (typeof category !== "string" || category.trim() === "") {
      return { error: "Invalid category" };
    }
  }

  // note
  if (note !== undefined) {
    if (typeof note !== "string") {
      return { error: "Note must be a string" };
    }
  }

  // edge case: empty body
  if (Object.keys(req.body).length === 0) {
    return { error: "No fields provided for update" };
  }

  return { error: null };
};

exports.recordIdParamSchema = (req) => {
  const { id } = req.params;

  if (isNaN(Number(id))) {
    return { error: "Invalid record ID" };
  }

  return { error: null };
};

exports.recordQuerySchema = (req) => {
  const { type, startDate, endDate } = req.query;

  if (type && !["income", "expense"].includes(type)) {
    return { error: "Invalid type filter" };
  }

  if (startDate && isNaN(Date.parse(startDate))) {
    return { error: "Invalid startDate" };
  }

  if (endDate && isNaN(Date.parse(endDate))) {
    return { error: "Invalid endDate" };
  }

  return { error: null };
};
