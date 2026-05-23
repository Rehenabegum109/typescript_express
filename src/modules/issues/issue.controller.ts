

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


// export const createIssue = catchAsync(
//   async (req: Request, res: Response) => {
//     if (!req.user) {
//       throw new AppError("Unauthorized", 401);
//     }

//     const issue = await createIssueDB({
//       title: req.body.title,
//       description: req.body.description,
//       type: req.body.type,
//       reporter_id: req.user.id,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Issue created successfully",
//       data: issue,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Create issue failed",
//     });
//   }
// );


// export const getAllIssues = catchAsync(
//   async (req: Request, res: Response) => {
//     const { sort, type, status } = req.query;

//     const issues = await getAllIssuesDB(
//       sort as string,
//       type as string,
//       status as string
//     );

//     return res.status(200).json({
//       success: true,
//       data: issues,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch issues",
//     });
//   }
// };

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

// import {
//   createIssueDB,
//   deleteIssueDB,
//   getAllIssuesDB,
//   getIssueByIdDB,
//   updateIssueDB,
// } from "./issue.service";

// type AuthReq = Request & {
//   user?: {
//     id: number;
//     role: string;
//   };
// };

// // export const createIssue = async (
// //   req: AuthReq,
// //   res: Response
// // ): Promise<void> => {
// //   try {
// //     const issue = await createIssueDB({
// //       ...req.body,
// //       reporter_id: req.user?.id,
// //     });

// //     res.status(201).json({
// //       success: true,
// //       data: issue,
// //     });
// //   } catch {
// //     res.status(500).json({
// //       success: false,
// //       message: "Create failed",
// //     });
// //   }
// // };

// export const createIssue = async (req: Request, res: Response) => {
//   try {
//     if (!req.user) {
//       res.status(401).json({ success: false, message: "Unauthorized" });
//       return;
//     }

//     const issue = await createIssueDB({
//       ...req.body,
//       reporter_id: req.user.id,
//     });

//     res.status(201).json({
//       success: true,
//       data: issue,
//     });
//   } catch {
//     res.status(500).json({ success: false, message: "Create failed" });
//   }
// };
// export const getAllIssues = async (
//   req: Request,
//   res: Response
// ): Promise<void> => {
//   try {
//     const issues = await getAllIssuesDB();

//     res.status(200).json({
//       success: true,
//       data: issues,
//     });
//   } catch {
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch issues",
//     });
//   }
// };

// export const getIssueById = async (
//   req: Request,
//   res: Response
// ): Promise<void> => {
//   try {
//     const issue = await getIssueByIdDB(Number(req.params.id));

//     if (!issue) {
//       res.status(404).json({
//         success: false,
//         message: "Issue not found",
//       });
//       return;
//     }

//     res.status(200).json({
//       success: true,
//       data: issue,
//     });
//   } catch {
//     res.status(500).json({
//       success: false,
//       message: "Failed",
//     });
//   }
// };

// export const updateIssue = async (
//   req: AuthReq,
//   res: Response
// ): Promise<void> => {
//   try {
//     const id = Number(req.params.id);

//     const updatedIssue = await updateIssueDB(id, req.body);

//     if (!updatedIssue) {
//       res.status(404).json({
//         success: false,
//         message: "Issue not found",
//       });
//       return;
//     }

//     res.status(200).json({
//       success: true,
//       message: "Issue updated successfully",
//       data: updatedIssue,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to update issue",
//     });
//   }
// };

// export const deleteIssue = async (req: Request, res: Response) => {
//   try {
//     const id = Number(req.params.id);

//     const issue = await getIssueByIdDB(id);

//     if (!issue) {
//       res.status(404).json({
//         success: false,
//         message: "Issue not found",
//       });
//       return;
//     }

//     if (!req.user || req.user.role !== "maintainer") {
//       res.status(403).json({
//         success: false,
//         message: "Only maintainer can delete issue",
//       });
//       return;
//     }

//     await deleteIssueDB(id);

//     res.status(200).json({
//       success: true,
//       message: "Issue deleted successfully",
//     });
//   } catch {
//     res.status(500).json({
//       success: false,
//       message: "Delete failed",
//     });
//   }
// };