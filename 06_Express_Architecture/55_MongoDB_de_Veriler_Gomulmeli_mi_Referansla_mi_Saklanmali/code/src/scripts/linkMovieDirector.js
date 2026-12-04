import "dotenv/config";
import mongoose from "mongoose";
import { initMongoConnection } from "../db/initMongoConnection.js";
import { Movie } from "../db/models/movie.js";
import { Director } from "../db/models/director.js";

const movieId = process.argv[2];

if (!mongoose.isObjectIdOrHexString(movieId)) {
  console.error("Komutun sonuna filmin geçerli _id değerini yazın.");
  process.exitCode = 1;
} else {
  try {
    await initMongoConnection();

    const movie = await Movie.findById(movieId).exec();

    if (movie === null) {
      throw new Error("Bu _id değerine sahip film bulunamadı.");
    }

    let director = await Director.findOne({
      name: "Christopher Nolan",
      birthYear: 1970,
    }).exec();

    if (director === null) {
      director = new Director({
        name: "Christopher Nolan",
        birthYear: 1970,
        country: "United Kingdom",
      });

      await director.save();
    }

    movie.director = director._id;
    await movie.save();

    console.log("İlişkilendirilen film:", movie.title);
    console.log("Yönetmenin _id değeri:", director._id.toString());
  } catch (error) {
    console.error("İlişki kurulamadı:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
