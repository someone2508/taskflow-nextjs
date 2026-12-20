import { NextResponse } from "next/server";
import { requestLogger } from "./lib/custom-middleware";

// export function proxy(request) {
//   console.log("Incoming request : ", request.method);
//   console.log("Requested URL: ", request.url);

//   return NextResponse.next();
// }

// api/tasks -> /api/maintanance

// export function proxy(request) {
//   const requestId = crypto.randomUUID();
//   const requestHeaders = new Headers(request.headers);

//   requestHeaders.set("x-request-id", requestId);
//   requestHeaders.set("x-app-name", "TaskFlow");

//   const response = NextResponse.next({
//     request: {
//       headers: requestHeaders,
//     },
//   });

//   response.headers.set("x-request-id", requestId);

//   return response;
// }

// export function proxy(request) {
//   const maintananceMode = false;

//   const reqUrl = request.nextUrl.pathname;

//   //   /api/health, /maintenance
//   if (maintananceMode && reqUrl != "/maintenance" && reqUrl != "/api/health") {
//     console.log("Redirecting the request to the maintenance mode");
//     return NextResponse.redirect(new URL("/maintenance", request.url));
//   }

//   console.log("Allowing the request to flow");
//   return NextResponse.next();
// }

export function proxy(request) {
  requestLogger(request);

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
