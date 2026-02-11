import { AsyncLocalStorage } from "node:async_hooks";

type RequestContext = {
  request: Request;
};

const requestContext = new AsyncLocalStorage<RequestContext>();

export function runWithRequest<T>(request: Request, fn: () => Promise<T>) {
  return requestContext.run({ request }, fn);
}

export function getRequest() {
  const store = requestContext.getStore();

  if (!store) {
    throw new Error("Request context not available");
  }

  return store.request;
}
