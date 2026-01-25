//API dùng cho serverside rendering
const {
  GetHomePage,
  GetHomePageDetail,
  GetHomePageAbout,
} = require("../controller/home.controller");

const express = require("express");
const router = express.Router();

router.get("/", GetHomePage); //tự động truyền req, res vào hàm GetHomePage (tác dụng của express.Router)
router.get("/detail", GetHomePageDetail);
router.get("/about", GetHomePageAbout);
module.exports = router; //export the router
