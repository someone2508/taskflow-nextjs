// localhost:3000/api/tasks/101

import { tasks } from "../../../../lib/db";

export async function GET(request, { params }) {
  let { id } = await params;

  const foundTask = tasks.filter((task) => task.id == id);

  return Response.json({
    message: "Fetched task",
    data: foundTask ? [foundTask] : [],
  });
}
