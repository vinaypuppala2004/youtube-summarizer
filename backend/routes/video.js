const { Router } = require("express");

const videoRouter = Router();

const { getSummary, getBulletPoints, getShortSummary} = require("../controllers/videoController");

videoRouter.post("/long-summary", getSummary);
videoRouter.post("/bulletpoints", getBulletPoints);
videoRouter.post("/short-summary", getShortSummary);

module.exports = videoRouter;

