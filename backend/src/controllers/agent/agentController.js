import db from "../../models/index.js";
import passport from "../../config/passport.js";
import uploadService from "../../service/service.js";

const Property = db.Property;

export const addProperty = async (req, res, next) => {
    try {
        const basicInfo = JSON.parse(req.body.basicInfo);
        const propertyDetails = JSON.parse(req.body.propertyDetails);
        const configurations = JSON.parse(req.body.configurations);
        const { configurationImages, images, videos, rera, floorPlanDocument, legalNoc, ownershipProof } = req.files;
        const uploadedConfigurationImages = await uploadService(configurationImages);
        const uploadedImages = await uploadService(images);
        const uploadedVideos = await uploadService(videos);
        const uploadedRera = await uploadService(rera);
        const uploadedFloorPlanDocument = await uploadService(floorPlanDocument);
        const uploadedLegalNoc = await uploadService(legalNoc);
        const uploadedOwnershipProof = await uploadService(ownershipProof);

        const property = await Property.create({
            ...basicInfo,
            ...propertyDetails,
            ...configurations,
            configurationImages: uploadedConfigurationImages,
            images: uploadedImages,
            videos: uploadedVideos,
            rera: uploadedRera,
            floorPlanDocument: uploadedFloorPlanDocument,
            legalNoc: uploadedLegalNoc,
            ownershipProof: uploadedOwnershipProof,
        });
    } catch (error) {
        console.log("error in creating the property", error);
    }
} 