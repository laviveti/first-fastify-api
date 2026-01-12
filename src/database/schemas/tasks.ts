import z from "zod"

export const tasksStatus = ["pending", "progress", "completed"] as const

export type TasksStatus = (typeof tasksStatus)[number]

export interface TaskSchema {
  id: string
  name: string
  status: TasksStatus
  createdAt: Date
}

export type CreateTaskSchema = Omit<TaskSchema, "id" | "createdAt" | "status">

export type UpdateTaskSchema = Partial<Omit<TaskSchema, "id" | "createdAt">>
