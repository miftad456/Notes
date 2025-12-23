import 'dotenv/config'; // <-- load .env into process.env immediately

import app from "./app.js";
import { connectDB } from "./infrastructure/database/mongoose.js";

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
