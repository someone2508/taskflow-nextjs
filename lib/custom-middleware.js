export function requestLogger(request) {
  console.log("----------------------");
  console.log("Taskflow Request");
  console.log("Method : ", request.method);
  console.log("Path : ", request.nextUrl.pathname);
  console.log("Time : ", new Date().toISOString());
  console.log("----------------------");

  return null;
}
