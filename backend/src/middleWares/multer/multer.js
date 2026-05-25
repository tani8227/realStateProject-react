import multer from "multer";

const storage = multer.diskStorage({
    filename: function (req, file, cb) {
         cb(null, Date.now() + "-" + file.originalname);
    }
});

const multerUpload = multer({ storage: storage })

export default multerUpload;