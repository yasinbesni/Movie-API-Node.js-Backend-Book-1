import mongoose from "mongoose";

export const initMongoConnection = async () => {
  const mongoUrl = process.env.MONGODB_URL;

  if (!mongoUrl) {
    throw new Error("MONGODB_URL ortam değişkeni tanımlı değil.");
  }

  try {
    await mongoose.connect(mongoUrl);

    console.log("MongoDB bağlantısı başarılı.");
  } catch (error) {
    console.error("MongoDB bağlantısı kurulamadı:", error.message);
    throw error;
  }
};
