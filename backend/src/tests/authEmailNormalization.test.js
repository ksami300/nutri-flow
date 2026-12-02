const {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
} = require("../validation/schemas");

describe("authentication email normalization", () => {
  it("trims and lowercases login, registration, and password recovery emails", () => {
    const cases = [
      [loginSchema, { email: "  USER@Example.COM ", password: "Passphrase1" }],
      [registerSchema, { name: "User", email: "  USER@Example.COM ", password: "Passphrase1" }],
      [forgotPasswordSchema, { email: "  USER@Example.COM " }],
    ];

    for (const [schema, input] of cases) {
      const { error, value } = schema.validate(input);
      expect(error).toBeUndefined();
      expect(value.email).toBe("user@example.com");
    }
  });
});
