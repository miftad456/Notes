export const validate = (schema) => {
  return (req, res, next) => {
    try {
      // Validate request body against Zod schema
      schema.parse(req.body);
      next();
    } catch (error) {
      return res.status(400).json({
        message: "Validation error",
        errors: error.errors
      });
    }
  };
};
