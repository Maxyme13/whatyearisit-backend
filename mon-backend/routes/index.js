var express = require("express");
var router = express.Router();

/* GET home page. */
router.get("/year", (req, res) => {
  const currentYear = new Date().getFullYear();
  res.json({ year: currentYear });
});

module.exports = router;
