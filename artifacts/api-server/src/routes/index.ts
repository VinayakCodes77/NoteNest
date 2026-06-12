import { Router, type IRouter } from "express";
import healthRouter from "./health";
import speedInsightsRouter from "./speed-insights-demo";

const router: IRouter = Router();

router.use(healthRouter);
router.use(speedInsightsRouter);

export default router;
