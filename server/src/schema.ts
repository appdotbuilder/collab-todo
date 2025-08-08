import { z } from 'zod';

// Enums
export const taskStatusEnum = z.enum(['pending', 'in_progress', 'completed', 'cancelled']);
export const taskPriorityEnum = z.enum(['low', 'medium', 'high', 'urgent']);
export const userRoleEnum = z.enum(['free', 'premium']);
export const notificationTypeEnum = z.enum(['task_assigned', 'task_updated', 'task_completed', 'task_due_soon', 'comment_added']);
export const authProviderEnum = z.enum(['email', 'google']);

export type TaskStatus = z.infer<typeof taskStatusEnum>;
export type TaskPriority = z.infer<typeof taskPriorityEnum>;
export type UserRole = z.infer<typeof userRoleEnum>;
export type NotificationType = z.infer<typeof notificationTypeEnum>;
export type AuthProvider = z.infer<typeof authProviderEnum>;

// User schemas
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  role: userRoleEnum,
  auth_provider: authProviderEnum,
  avatar_url: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type User = z.infer<typeof userSchema>;

export const createUserInputSchema = z.object({
  email: z.string().email(),
  name: z.string(),
  auth_provider: authProviderEnum,
  avatar_url: z.string().nullable().optional(),
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const updateUserInputSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  role: userRoleEnum.optional(),
  avatar_url: z.string().nullable().optional(),
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

// Task schemas
export const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  status: taskStatusEnum,
  priority: taskPriorityEnum,
  due_date: z.coerce.date().nullable(),
  created_by: z.string(),
  assigned_to: z.string().nullable(),
  is_recurring: z.boolean(),
  recurring_pattern: z.string().nullable(), // JSON string for recurring rules
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type Task = z.infer<typeof taskSchema>;

export const createTaskInputSchema = z.object({
  title: z.string().min(1),
  description: z.string().nullable().optional(),
  priority: taskPriorityEnum,
  due_date: z.coerce.date().nullable().optional(),
  assigned_to: z.string().nullable().optional(),
  is_recurring: z.boolean().optional().default(false),
  recurring_pattern: z.string().nullable().optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskInputSchema>;

export const updateTaskInputSchema = z.object({
  id: z.string(),
  title: z.string().optional(),
  description: z.string().nullable().optional(),
  status: taskStatusEnum.optional(),
  priority: taskPriorityEnum.optional(),
  due_date: z.coerce.date().nullable().optional(),
  assigned_to: z.string().nullable().optional(),
  is_recurring: z.boolean().optional(),
  recurring_pattern: z.string().nullable().optional(),
});

export type UpdateTaskInput = z.infer<typeof updateTaskInputSchema>;

// Task Tag schemas (Premium feature)
export const taskTagSchema = z.object({
  id: z.string(),
  name: z.string(),
  color: z.string(), // Hex color code
  created_by: z.string(),
  created_at: z.coerce.date(),
});

export type TaskTag = z.infer<typeof taskTagSchema>;

export const createTaskTagInputSchema = z.object({
  name: z.string().min(1),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Must be a valid hex color'),
});

export type CreateTaskTagInput = z.infer<typeof createTaskTagInputSchema>;

// Task Comments schemas (Premium feature)
export const taskCommentSchema = z.object({
  id: z.string(),
  task_id: z.string(),
  user_id: z.string(),
  content: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type TaskComment = z.infer<typeof taskCommentSchema>;

export const createTaskCommentInputSchema = z.object({
  task_id: z.string(),
  content: z.string().min(1),
});

export type CreateTaskCommentInput = z.infer<typeof createTaskCommentInputSchema>;

// Task Attachments schemas (Premium feature)
export const taskAttachmentSchema = z.object({
  id: z.string(),
  task_id: z.string(),
  file_name: z.string(),
  file_url: z.string(),
  file_size: z.number().int(),
  mime_type: z.string(),
  uploaded_by: z.string(),
  created_at: z.coerce.date(),
});

export type TaskAttachment = z.infer<typeof taskAttachmentSchema>;

export const createTaskAttachmentInputSchema = z.object({
  task_id: z.string(),
  file_name: z.string(),
  file_url: z.string(),
  file_size: z.number().int().positive(),
  mime_type: z.string(),
});

export type CreateTaskAttachmentInput = z.infer<typeof createTaskAttachmentInputSchema>;

// Notification schemas
export const notificationSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  type: notificationTypeEnum,
  title: z.string(),
  message: z.string(),
  task_id: z.string().nullable(),
  is_read: z.boolean(),
  created_at: z.coerce.date(),
});

export type Notification = z.infer<typeof notificationSchema>;

export const createNotificationInputSchema = z.object({
  user_id: z.string(),
  type: notificationTypeEnum,
  title: z.string(),
  message: z.string(),
  task_id: z.string().nullable().optional(),
});

export type CreateNotificationInput = z.infer<typeof createNotificationInputSchema>;

// Activity Log schemas (Premium feature)
export const activityLogSchema = z.object({
  id: z.string(),
  task_id: z.string(),
  user_id: z.string(),
  action: z.string(), // e.g., 'created', 'updated', 'completed', 'assigned'
  details: z.string().nullable(), // JSON string with change details
  created_at: z.coerce.date(),
});

export type ActivityLog = z.infer<typeof activityLogSchema>;

export const createActivityLogInputSchema = z.object({
  task_id: z.string(),
  action: z.string(),
  details: z.string().nullable().optional(),
});

export type CreateActivityLogInput = z.infer<typeof createActivityLogInputSchema>;

// Task search and filter schemas
export const taskFilterSchema = z.object({
  status: taskStatusEnum.optional(),
  priority: taskPriorityEnum.optional(),
  assigned_to: z.string().optional(),
  created_by: z.string().optional(),
  due_date_from: z.coerce.date().optional(),
  due_date_to: z.coerce.date().optional(),
  tags: z.array(z.string()).optional(),
  search: z.string().optional(),
});

export type TaskFilter = z.infer<typeof taskFilterSchema>;

// Pagination schema
export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
});

export type Pagination = z.infer<typeof paginationSchema>;

// Task list response schema
export const taskListResponseSchema = z.object({
  tasks: z.array(taskSchema),
  total: z.number().int(),
  page: z.number().int(),
  limit: z.number().int(),
  has_more: z.boolean(),
});

export type TaskListResponse = z.infer<typeof taskListResponseSchema>;

// Mark notification as read schema
export const markNotificationReadInputSchema = z.object({
  id: z.string(),
});

export type MarkNotificationReadInput = z.infer<typeof markNotificationReadInputSchema>;

// Bulk update tasks schema
export const bulkUpdateTasksInputSchema = z.object({
  task_ids: z.array(z.string()).min(1),
  updates: z.object({
    status: taskStatusEnum.optional(),
    priority: taskPriorityEnum.optional(),
    assigned_to: z.string().nullable().optional(),
  }),
});

export type BulkUpdateTasksInput = z.infer<typeof bulkUpdateTasksInputSchema>;