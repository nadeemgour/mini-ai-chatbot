const express = require("express");
const router = express.Router();

const upload = require("../middlewares/upload.middleware");
const documentController = require("../controllers/document.controller");
const authenticate = require("../middlewares/auth.middleware");
const managementController = require("../controllers/document-management.controller");

 
router.post("/upload", authenticate,  upload.single("document"),
    documentController.upload
);

router.get("/", authenticate, managementController.getDocuments);

router.delete("/:id", authenticate, managementController.deleteDocument);

module.exports = router;