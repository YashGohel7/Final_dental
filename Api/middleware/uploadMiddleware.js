import multer from "multer";
import path from "path";
import fs from "fs";
import { FOLDER_NAME, FILE_EXTENSION } from "../common/constants.js";

// ─────────────────────────────────────────────
// Helper: resolve local upload folder from your
// existing FOLDER_NAME constants
// ─────────────────────────────────────────────
const getFolderPath = (folderId) => {
  switch (folderId) {
    case FOLDER_NAME.USER_PROFILES:
      return "./uploads/user_profiles/";
    default:
      return "./uploads/misc/";
  }
};

// ─────────────────────────────────────────────
// Helper: resolve allowed extension from your
// existing FILE_EXTENSION constants
// ─────────────────────────────────────────────
const getAllowedExtension = (type) => {
  switch (type) {
    case "USER":
      return FILE_EXTENSION.USER; // .jpg
    case "EMAIL":
      return FILE_EXTENSION.EMAIL; // .jpg
    case "LOGO":
      return FILE_EXTENSION.LOGO; // .jpg
    case "WEB":
      return FILE_EXTENSION.WEB; // .jpg
    default:
      return ".jpg";
  }
};

// ─────────────────────────────────────────────
// Allowed MIME types (extend if you add .png
// or .pdf to your FILE_EXTENSION constants)
// ─────────────────────────────────────────────
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

// ─────────────────────────────────────────────
// Storage engine factory
// Pass folderId (from FOLDER_NAME) so each
// route stores files in the correct sub-folder.
// ─────────────────────────────────────────────
const buildStorage = (folderId) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      const folderPath = getFolderPath(folderId);

      // Auto-create the directory if it doesn't exist
      fs.mkdirSync(folderPath, { recursive: true });
      cb(null, folderPath);
    },

    filename: (req, file, cb) => {
      // Format: userId_timestamp.ext  (userId comes from auth middleware)
      const userId = req.user?._id || req.body?.userId || "unknown";
      const ext = path.extname(file.originalname).toLowerCase() || ".jpg";
      const filename = `${userId}_${Date.now()}${ext}`;
      cb(null, filename);
    },
  });

// ─────────────────────────────────────────────
// File filter — validates MIME type
// ─────────────────────────────────────────────
const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        `Invalid file type "${file.mimetype}". Only JPEG, PNG, and WebP images are allowed.`,
      ),
      false,
    );
  }
};

// ─────────────────────────────────────────────
// Pre-built upload instances (one per folder)
// Import whichever you need in your routes.
// ─────────────────────────────────────────────

/** For user profile pictures  →  FOLDER_NAME.USER_PROFILES */
export const uploadUserProfile = multer({
  storage: buildStorage(FOLDER_NAME.USER_PROFILES),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

// Add more instances here when you add new FOLDER_NAME entries, e.g.:
// export const uploadLogo = multer({ storage: buildStorage(FOLDER_NAME.LOGOS), ... });

// ─────────────────────────────────────────────
// Generic factory — use when you want to pick
// the folder dynamically at the route level.
//
// Usage:
//   router.post("/upload", createUploader(FOLDER_NAME.USER_PROFILES).single("avatar"), handler)
// ─────────────────────────────────────────────
export const createUploader = (folderId, maxSizeMB = 5) =>
  multer({
    storage: buildStorage(folderId),
    fileFilter,
    limits: { fileSize: maxSizeMB * 1024 * 1024 },
  });

// ─────────────────────────────────────────────
// Multer error handler middleware
// Add this AFTER your route in Express so multer
// errors return clean JSON instead of crashing.
//
// Usage in index.js (after all routes):
//   app.use(handleUploadError);
// ─────────────────────────────────────────────
export const handleUploadError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    // Multer-specific errors (file too large, unexpected field, etc.)
    const messages = {
      LIMIT_FILE_SIZE: "File is too large. Maximum allowed size is 5 MB.",
      LIMIT_FILE_COUNT: "Too many files uploaded at once.",
      LIMIT_UNEXPECTED_FILE: `Unexpected field name. Use the correct field name in your form.`,
    };
    return res.status(400).json({
      success: false,
      error_code: `MULTER_${err.code}`,
      error_description: messages[err.code] || err.message,
    });
  }

  if (err) {
    // Custom errors thrown from fileFilter
    return res.status(400).json({
      success: false,
      error_code: "UPLOAD_ERROR",
      error_description: err.message,
    });
  }

  next();
};
