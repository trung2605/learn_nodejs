const GetHomePage = (req, res) => {
  return res.send('<h1>Welcome to Home Page</h1>')
}

const GetHomePageDetail = (req, res) => {
  return res.send('<h1>Welcome to Home Page Detail</h1>')
}

const GetHomePageAbout = (req, res) => {
  return res.render('about.ejs') //render file about.ejs
}

module.exports = {
  GetHomePage,
  GetHomePageDetail,
  GetHomePageAbout
}