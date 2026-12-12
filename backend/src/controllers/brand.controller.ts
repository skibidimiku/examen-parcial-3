
import  type { Request, Response } from "express";
import { Brand } from "../models/index.ts";

export class BrandController {
  public async getBrands(req:Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);

      const offset = (page - 1) * limit;
      const brands = await Brand.findAll({ limit, offset });
      const count = await Brand.count();

      res.status(200).json({
        data: brands,
        page,
        limit,
        count
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createBrand(req: Request, res: Response) {
    try {
      const brand = await Brand.create(req.body);
      res.status(201).json({ message: "brand created", brand });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}