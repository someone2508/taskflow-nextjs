import { tasks } from "../../../lib/db";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const status = searchParams.get("status");
  const priority = searchParams.get("priority");
  const search = searchParams.get("search");

  let result = [...tasks];

  if (status) {
    result = result.filter((task) => task.status === status);
  }

  if (priority) {
    result = result.filter((task) => task.priority === priority);
  }

  if (search) {
    result = result.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  return Response.json({
    success: true,
    total: result.length,
    data: result,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    const { title, description, status, priority, projectId, assignedTo } =
      body;

    if (!title || !projectId || !assignedTo) {
      return Response.json({
        success: false,
        message: "Title, projectId and assignedTo are required",
      });
    }

    const newTask = {
      id: crypto.randomUUID(),
      title,
      description: description || "",
      status: status || "TODO",
      priority: priority || "MEDIUM",
      projectId,
      assignedTo,
      createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);

    return Response.json(
      {
        success: true,
        message: "Task Created successfully",
        data: newTask,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Invalid request body",
      },
      {
        status: 400,
      }
    );
  }
}
