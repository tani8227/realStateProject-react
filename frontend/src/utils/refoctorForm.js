const refactorForm = (data) => {

    const formData = new FormData();

     console.log(data);
    formData.append("basicInfo", JSON.stringify(data.basicInfo));
    formData.append("propertyDetails", JSON.stringify(data.propertyDetails));

    const configurationData = {
        configurationName: data?.configurations?.configurationName,
        totalUnits: data?.configurations?.totalUnits,
        price: data?.configurations?.price,
        area: data?.configurations?.area,
        availableUnits: data?.configurations?.availableUnits,
    };

    formData.append(
        "configurations",
        JSON.stringify(configurationData)
    );


    data?.configurations?.floorPlan?.forEach((ele)=>
        {
            formData.append("configurationImages", ele.file);
        })

    // Images
    data?.media?.images?.forEach((img) => {
        formData.append("images", img.file);
    });

    // Videos
    data?.media?.videos?.forEach((video) => {
        formData.append("videos", video.file);
    });

       
    data?.documents?.rera?.forEach((file) => {
        formData.append("rera", file);
    });

    data?.documents?.floorPlan?.forEach((file) => {
        formData.append("floorPlanDocument", file);
    });

    data?.documents?.legalNoc?.forEach((file) => {
        formData.append("legalNoc", file);
    });

    data?.documents?.ownershipProof?.forEach((file) => {
        formData.append("ownershipProof", file);
    });


    for (let [key, value] of formData.entries()) {
        console.log("see--->",key, value);
    }

    return formData;
};

export default refactorForm;