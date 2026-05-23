import express from "express";


import {
  createIssue,
  getAllIssues,
  getIssueById,
  updateIssue,
  deleteIssue,
} from "./issue.controller";
import { auth } from "../../middlewers/auth.middleware";
import { authorize } from "../../middlewers/role.middleware";



const router = express.Router();

router.get("/", getAllIssues);
router.get("/:id", getIssueById);

router.post("/", auth, createIssue);
router.patch("/:id", auth, updateIssue);
router.delete("/:id", auth, authorize("maintainer"), deleteIssue);


export default router;