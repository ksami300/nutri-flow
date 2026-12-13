jest.mock("../utils/logger", () => ({
  error: jest.fn(),
}));

const logger = require("../utils/logger");
const { sentryErrorHandler } = require("../middleware/sentryMiddleware");

describe("Sentry error middleware", () => {
  it("logs errors and lets the shared handler produce the client response", () => {
    const error = new Error("request failed");
    const req = { originalUrl: "/api/test", method: "GET" };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    sentryErrorHandler(error, req, res, next);

    expect(logger.error).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(error);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });
});
