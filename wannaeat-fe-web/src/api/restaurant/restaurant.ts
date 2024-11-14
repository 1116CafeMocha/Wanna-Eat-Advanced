import { authClientInstance, clientInstance } from "@/utils/http-client";

export const getRestaurantCategories = async () => {
  return await authClientInstance
    .get("/api/public/restaurants/categories")
    .then((result) => result)
    .catch((error) => error);
};

export const registRestaurantInfo = async (
  restaurantBusinessNumber: string,
  restaurantOwnerName: string,
  restaurantAddress: string,
  restaurantPhone: string,
  restaurantName: string,
  restaurantCategoryId: number,
  latitude: number,
  longitude: number
) => {
  return await authClientInstance
    .post("/api/restaurants", {
      restaurantBusinessNumber: restaurantBusinessNumber,
      restaurantOwnerName: restaurantOwnerName,
      restaurantAddress: restaurantAddress,
      restaurantPhone: restaurantPhone,
      restaurantName: restaurantName,
      restaurantCategoryId: restaurantCategoryId,
      latitude: latitude,
      longitude: longitude,
      depositPerMember: 10000,
      restaurantOpenTime: "11:00",
      restaurantCloseTime: "21:00",
    })
    .then((result) => result)
    .catch((error) => error);
};

export const getRestaurantInfo = async (restaurantId: number) => {
  return await authClientInstance
    .get("/api/restaurants/" + restaurantId)
    .then((result) => result)
    .catch((error) => error);
};

export const updateRestaurantInfo = async (
  restaurantId: number,
  formData: FormData
) => {
  return await authClientInstance.patch(
    "/api/restaurants/" + restaurantId,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
};
