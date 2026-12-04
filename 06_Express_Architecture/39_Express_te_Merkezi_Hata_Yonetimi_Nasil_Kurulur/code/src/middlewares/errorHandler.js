export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "İstek gövdesi geçerli JSON olmalıdır.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "İstek gövdesi izin verilen boyutu aşıyor.",
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Film bilgileri geçerli değil. Başlığı ve sayısal alanları kontrol edin.",
    });
  }

  console.error(error);

  res.status(500).json({
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
};
