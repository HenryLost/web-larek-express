import { Request, Response, NextFunction } from "express";
import { randomUUID } from "crypto";
import Product from "../models/product";
import type { IOrder } from "../types/order";
import { BadRequestError } from "../errors/bad-request-error";

export const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { items, total }: IOrder = req.body;

    const products = await Product.find({
      _id: { $in: "items" },
    });

    const calculatedTotal = products.reduce(
      (sum, product) => sum + (product.price ?? 0),
      0,
    );

    if (products.length !== items.length) {
      throw new BadRequestError("Один или несколько товаров не найдены");
    }

    if (products.some((product) => product.price === null)) {
      throw new BadRequestError(
        "Один или несколько товаров недоступны для покупки",
      );
    }

    if (calculatedTotal !== total) {
      throw new BadRequestError("Некорректная сумма заказа");
    }

    return res.status(200).send({
      id: randomUUID(),
      total: calculatedTotal,
    });
  } catch (error) {
    next(error);
  }
};
