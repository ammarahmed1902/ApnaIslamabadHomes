export function GET(request: Request) {
  return Response.redirect(
    new URL("/apna-islamabad-homes-logo.svg", request.url),
    307,
  );
}
