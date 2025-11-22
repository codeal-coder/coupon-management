import express from "express"
import couponRoute from "./routes/couponRoute.js"
import userRoute from "./routes/userRoute.js"
import applyRoute from "./routes/applyCoupon.js"
const app = express();

app.use(express.json());



app.use('/coupons', couponRoute);
app.use("/best-coupon",couponRoute);
app.use('/login', userRoute);
app.use('/apply-coupon', applyRoute);

app.get('/', (req, res) => {
  res.json({ status: "ok Demo login: id: hire-me@anshumat.org  pass:HireMe@2025!" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("Demo login: id: hire-me@anshumat.org  pass:HireMe@2025!");
});
