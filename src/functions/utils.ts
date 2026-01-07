import { DefineRoutesHandler } from "#settings/types.js";
import { FastifyInstance } from "fastify";

export function defineRoutesHandler(handler: DefineRoutesHandler) {
  return function (app: FastifyInstance, _: {}, done: Function) {
    handler(app);
    done();
  };
}
