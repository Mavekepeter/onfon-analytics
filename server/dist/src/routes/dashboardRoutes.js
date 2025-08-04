"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dashboardContrller_1 = require("../controllers/dashboardContrller");
const router = (0, express_1.Router)();
router.get("/", dashboardContrller_1.getDashboardMetric);
exports.default = router;
