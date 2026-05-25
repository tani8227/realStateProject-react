import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = async (filePath) => {
    try {

        const res = await cloudinary.uploader.upload(`${filePath}`,
            {
                resource_type: "auto",
            }
        );
        const result =
        {
            url: res.url,
            id: res.public_id
        }
        return result;
    } catch (error) {
        console.log(error)
    }
}

export default uploadToCloudinary;