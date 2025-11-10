import express, { Request, Response, RequestHandler } from "express";
import axios from "axios";
import Conversion from "../models/Conversion";

const router = express.Router();

const convertCurrency: RequestHandler = async (req: Request, res: Response) => {
  try {
    const { from, to, amount } = req.body;

    if (!from || !to || !amount) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const { data } = await axios.get(
      `https://api.exchangerate-api.com/v4/latest/${from}`
    );

    const rate = data.rates[to];

    if (!rate) {
      res.status(400).json({ error: "Invalid currency code" });
      return;
    }

    const result = Number(amount) * rate;

    const conversion = await Conversion.create({
      from,
      to,
      amount,
      rate,
      result,
    });

    res.json({ success: true, conversion });
  } catch (error: any) {
    console.error("Currency conversion error:", error.message);
    res.status(500).json({ error: "Currency conversion failed" });
  }
};


/**
 * @swagger
 * /api/convert:
 *   post:
 *     summary: Convert one currency to another
 *     tags: [Currency]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               from:
 *                 type: string
 *                 example: USD
 *               to:
 *                 type: string
 *                 example: INR
 *               amount:
 *                 type: number
 *                 example: 10
 *     responses:
 *       200:
 *         description: Successful currency conversion
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 conversion:
 *                   type: object
 *                   properties:
 *                     from:
 *                       type: string
 *                     to:
 *                       type: string
 *                     amount:
 *                       type: number
 *                     rate:
 *                       type: number
 *                     result:
 *                       type: number
 */

router.post("/convert", convertCurrency);

export default router;
