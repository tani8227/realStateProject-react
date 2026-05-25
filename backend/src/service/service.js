import uploadToCloudinary from "../utils/uploadToCloudinary.js";


const uploadService = async (data) => {
    try {
        const newData = await Promise.all(
            data.map(async (ele) => {
               return await uploadToCloudinary(ele.path);
            })
        );
        console.log("newData",newData)
        return newData;
    } catch (error) {
        console.log("error in uploading to cloudinary", error);
    }
}

export default uploadService;