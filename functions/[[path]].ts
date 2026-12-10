// @ts-expect-error TanStack generates this server bundle during the build; it has no declaration file.
import startHandler from "../dist/server/server";

type StartRequestHandler = {
  fetch(request: Request): Promise<Response> | Response;
};

const handler = startHandler as StartRequestHandler;

export const onRequest = ({ request }: { request: Request }) =>
  handler.fetch(request);
