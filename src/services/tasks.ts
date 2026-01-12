import { db } from "#database/"
import { CreateTaskSchema, TasksStatus, UpdateTaskSchema } from "#schemas/tasks.js"

async function exists(id: string) {
  return await db.tasks.has(id)
}

async function getTaskById(id: string) {
  return await db.tasks.get(id)
}

async function getAllTasks() {
  const data = await db.tasks.all()
  return data.map(({ value }) => value)
}

async function createTask(data: CreateTaskSchema) {
  const createdAt = new Date()
  const id = createdAt.getTime().toString()
  const status: TasksStatus = "pending"
  return await db.tasks.set(id, { ...data, id, createdAt, status })
}

async function updateTask(id: string, data: UpdateTaskSchema) {
  const task = await getTaskById(id)
  return await db.tasks.set(id, { ...task, ...data })
}

async function deleteTask(id: string) {
  return await db.tasks.delete(id)
}

export const tasksService = {
  exists,
  getById: getTaskById,
  getAll: getAllTasks,
  create: createTask,
  update: updateTask,
  delete: deleteTask,
}
