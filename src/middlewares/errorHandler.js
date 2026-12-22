import { ZodError } from "zod";

export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "Validation failed",
      details: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  if (err.code === "P2002") {
    return res.status(400).json({
      error: "Duplicate value",
      message: "A record with this unique field already exists",
    });
  }

  if (err.code === "P2025") {
    return res.status(404).json({
      error: "Not Found",
      message: "Requested record was not found",
    });
  }

  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: status === 500 ? "Internal Server Error" : "Error",
    message: err.message || "Something went wrong",
  });
}