const validateObjectId = require("../middleware/validateObjectId");
const { errorHandler } = require("../middleware/errorMiddleware");

describe("request error handling", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {};
    res = {
      statusCode: 200,
      status: jest.fn(function setStatus(code) {
        this.statusCode = code;
        return this;
      }),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  it("rejects malformed meal-plan IDs as a client error", () => {
    validateObjectId("meal plan")(req, res, next, "not-an-id");

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      error: "Invalid meal plan ID",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("allows valid MongoDB object IDs", () => {
    validateObjectId("meal plan")(
      req,
      res,
      next,
      "507f1f77bcf86cd799439011",
    );

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  it.each([
    ["ValidationError", undefined, 400, "Request validation failed."],
    ["CastError", undefined, 400, "Invalid request value."],
    [undefined, 11000, 409, "A record with these details already exists."],
    [undefined, undefined, 403, "Forbidden"],
  ])("returns a stable client error for request errors", (name, code, status, message) => {
    errorHandler({ name, code, status, message: name || code ? "internal database details" : message }, req, res, next);

    expect(res.status).toHaveBeenCalledWith(status);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      success: false,
      error: message,
    }));
  });
});
