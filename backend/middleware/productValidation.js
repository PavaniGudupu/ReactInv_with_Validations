import { body } from 'express-validator';

export const addProductValidation = [

  body("product_name")
    .trim()
    .notEmpty()
    .withMessage("Product Name is required")
    .isLength({ min: 2 })
    .withMessage("Product Name must be at least 2 characters"),

  body("category_id")
    .notEmpty()
    .withMessage("Category is required")
    .isInt()
    .withMessage("Category Id must be an integer"),

  body("mrp")
    .notEmpty()
    .withMessage("MRP is required")
    .isFloat({ gt: 0 })
    .withMessage("MRP must be greater than zero"),

  body("sp")
    .notEmpty()
    .withMessage("SP is required")
    .isFloat({ gt: 0 })
    .withMessage("SP must be greater than zero"),

  body("cp")
    .notEmpty()
    .withMessage("CP is required")
    .isFloat({ gt: 0 })
    .withMessage("CP must be greater than zero")
    .custom((cp, { req }) => {
      const { mrp, sp } = req.body;
      if (Number(mrp) <= Number(sp) || Number(mrp) <= Number(cp)) {
        throw new Error("MRP must be greater than SP and CP");
      }
      if (Number(sp) <= Number(cp)) {
        throw new Error("SP must be greater than CP");
      }
      return true;
    }),

  body("classification")
    .optional()
    .isString()
    .withMessage("Classification must be text"),

  body("size")
    .optional()
    .isString()
    .withMessage("Size must be text"),
];


export const editProductValidation = [

  body("product_name")
    .trim()
    .notEmpty()
    .withMessage("Product Name is required"),

  body("category_id")
    .notEmpty()
    .withMessage("Category is required")
    .isInt()
    .withMessage("Category Id must be an integer"),

  body("mrp")
    .notEmpty()
    .withMessage("MRP is required")
    .isFloat({ gt: 0 })
    .withMessage("MRP must be greater than zero"),

  body("sp")
    .notEmpty()
    .withMessage("SP is required")
    .isFloat({ gt: 0 })
    .withMessage("SP must be greater than zero"),

  body("cp")
    .notEmpty()
    .withMessage("CP is required")
    .isFloat({ gt: 0 })
    .withMessage("CP must be greater than zero")
    .custom((cp, { req }) => {
      const { mrp, sp } = req.body;
      if (Number(mrp) <= Number(sp) || Number(mrp) <= Number(cp)) {
        throw new Error("MRP must be greater than SP and CP");
      }
      if (Number(sp) <= Number(cp)) {
        throw new Error("SP must be greater than CP");
      }
      return true;
    }),

  body("classification")
    .optional()
    .isString()
    .withMessage("Classification must be text"),

  body("size")
    .optional()
    .isString()
    .withMessage("Size must be text"),
];
