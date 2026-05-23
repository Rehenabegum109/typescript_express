

import type { Request, Response } from "express";
import {
  createIssueDB,
  getAllIssuesDB,
  getIssueByIdDB,
  updateIssueDB,
  deleteIssueDB,
} from "./issue.service";
import { catchAsync } from "../../utils/catchAsync";
import { AppError } from "../../utils/apperror";


export const createIssue = catchAsync(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new AppError("Unauthorized", 401);
    }

    const issue = await createIssueDB({
      title: req.body.title,
      description: req.body.description,
      type: req.body.type,
      reporter_id: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Issue created successfully",
      data: issue,
    });
  }
);

export const getAllIssues = catchAsync(
  async (req: Request, res: Response) => {
    const { sort, type, status } = req.query;

    const issues = await getAllIssuesDB(
      sort as string,
      type as string,
      status as string
    );

    res.status(200).json({
      success: true,
      data: issues,
    });
  }
);



export const getIssueById = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);

    const issue = await getIssueByIdDB(id);

    if (!issue) {
      throw new AppError("Issue not found", 404);
    }

    res.status(200).json({
      success: true,
      data: issue,
    });
  }
);


export const updateIssue = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);

    const existing = await getIssueByIdDB(id);

    if (!existing) {
      throw new AppError("Issue not found", 404);
    }

    // contributor restriction
    if (req.user!.role === "contributor") {
      if (
        existing.reporter_id !== req.user!.id ||
        existing.status !== "open"
      ) {
        throw new AppError("Forbidden", 403);
      }
    }

    const updated = await updateIssueDB(id, req.body);

    res.status(200).json({
      success: true,
      message: "Issue updated successfully",
      data: updated,
    });
  }
);

export const deleteIssue = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);

    const issue = await getIssueByIdDB(id);

    if (!issue) {
      throw new AppError("Issue not found", 404);
    }

    if (req.user!.role !== "maintainer") {
      throw new AppError(
        "Only maintainer can delete issue",
        403
      );
    }

    await deleteIssueDB(id);

    res.status(200).json({
      success: true,
      message: "Issue deleted successfully",
    });
  }
);
