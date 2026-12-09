export const issuerId = "DEMO-ISSUER-021";

export const ruleOptions = {
  string: {
    label: "String",
    field: "Activity category",
    test: "Activity category equals COVERED",
    example: "  covered  ",
    values: [
      { value: "  covered  ", label: "covered (lowercase with spaces)" },
      { value: "OTHER", label: "OTHER" },
      { value: "", label: "Missing category" },
    ],
  },
  boolean: {
    label: "Boolean",
    field: "Involvement flag",
    test: "Involvement flag is true",
    example: "Y",
    values: [
      { value: "Y", label: "Y · involved" },
      { value: "N", label: "N · no involvement" },
      { value: "", label: "Missing flag" },
    ],
  },
  revenue: {
    label: "Numeric · revenue %",
    field: "Revenue exposure",
    test: "Revenue exposure is at least 5%",
    example: "8.4",
    values: [
      { value: "8.4", label: "8.4%" },
      { value: "5", label: "5.0% · at the threshold" },
      { value: "4.9", label: "4.9%" },
      { value: "0", label: "0%" },
      { value: "", label: "Missing revenue percentage" },
    ],
  },
};

export function evaluateIssuer(rule, input) {
  const cleaned = input.trim().toUpperCase();
  if (!cleaned) {
    return {
      value: "Missing",
      outcome: "review",
      note: "The source value is missing. Hold this issuer for review.",
    };
  }

  if (rule === "boolean") {
    if (cleaned !== "Y" && cleaned !== "N") {
      return {
        value: "Invalid flag",
        outcome: "review",
        note: "The example expects Y or N. Hold this issuer for review.",
      };
    }
    return {
      value: cleaned === "Y" ? "true" : "false",
      outcome: cleaned === "Y" ? "include" : "exclude",
      note: "Map the source flag to a Boolean before checking the list rule.",
    };
  }

  if (rule === "revenue") {
    const percentage = Number(cleaned);
    if (!/^\d+(?:\.\d+)?$/.test(cleaned) || percentage > 100) {
      return {
        value: "Invalid percentage",
        outcome: "review",
        note: "The example expects a percentage between 0% and 100%.",
      };
    }
    return {
      value: `${percentage}%`,
      outcome: percentage >= 5 ? "include" : "exclude",
      note: "Convert the input to a decimal percentage and compare it with the sample threshold.",
    };
  }

  return {
    value: cleaned,
    outcome: cleaned === "COVERED" ? "include" : "exclude",
    note: "Trim spaces and normalize the case before checking the category.",
  };
}
