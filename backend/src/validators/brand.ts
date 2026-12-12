import { body, param } from "express-validator";

export const createBrandValidator = [
    body('name').isString().notEmpty({ ignore_whitespace: true }).withMessage('name is required'),
    body('description').isString().notEmpty({ ignore_whitespace: true }).withMessage('description is required'),
];

export const BrandIdValidator = param('id').isInt({ min: 1 }).withMessage('invalid product id');
