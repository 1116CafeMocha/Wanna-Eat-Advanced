import { authClientInstance, authWithRefreshClientInstance } from "@/utils/http-client";

// 레스토랑 ID를 가져오는 공통 함수
const getRestaurantId = (): number => {
  const restaurantId = window.localStorage.getItem("restaurantId");
  if (!restaurantId) {
    console.error("Restaurant ID not found in local storage.");
    throw new Error("Restaurant ID not found.");
  }
  return Number(restaurantId);
};

// 공통 에러 핸들링 함수
const handleApiError = (error: unknown, message: string): void => {
  console.error(`${message}:`, error);
  throw error;
};

// 이미지 파일 유효성 검사 및 변환 함수
const prepareImageFile = (image: Blob | File | null): File | Blob | null => {
  if (!image) return null;
  if (!(image instanceof File) && image instanceof Blob) {
    return new File([image], "decorated_image.png", { type: "image/png" });
  }
  if (!["image/jpeg", "image/png", "image/gif"].includes(image.type)) {
    console.warn(`Unsupported image format: ${image.type}`);
    return null;
  }
  return image;
};

// FormData에 메뉴 데이터 추가하는 함수
const appendMenuDataToFormData = (
  formData: FormData,
  data: Record<string, unknown>,
  restaurantId: number,
  key: string
) => {
  formData.append(
    key,
    new Blob([JSON.stringify({ ...data, restaurantId })], { type: "application/json" })
  );
};

// 카테고리 조회 API
export const fetchCategories = async () => {
  const restaurantId = getRestaurantId();
  return await authClientInstance
    .get("/api/public/restaurants/" + restaurantId + "/menu-categories")
    .then((response) => response.data.data.menuCategories)
    .catch((error) => {
      handleApiError(error, "Failed to fetch categories");
      return [];
    });
};

// 카테고리 생성 API
export const createCategory = async (categoryName: string) => {
  const restaurantId = getRestaurantId();
  return await authClientInstance
    .post("api/menus/categories", { menuCategoryName: categoryName, restaurantId })
    .then((response) => response.data)
    .catch((error) => handleApiError(error, "Failed to register category"));
};

// 카테고리 수정 API
export const updateCategory = async (categoryId: number, categoryName: string) => {
  return await authClientInstance
    .patch("/api/menus/categories/" + categoryId, { menuCategoryName: categoryName })
    .then((response) => response.data)
    .catch((error) => handleApiError(error, "Failed to update category"));
};

// 카테고리 삭제 API
export const deleteCategory = async (categoryId: number) => {
  return await authClientInstance
    .delete("/api/menus/categories/" + categoryId)
    .then((response) => response.data)
    .catch((error) => handleApiError(error, "Failed to delete category"));
};

// 매장별 메뉴 목록 조회 API
export const fetchMenuListByRestaurant = async () => {
  const restaurantId = getRestaurantId();
  try {
    const response = await authClientInstance.get(`/api/public/restaurants/${restaurantId}/menus`);
    return response.data?.data?.menuListByCategoryResponseDtos || [];
  } catch (error) {
    handleApiError(error, "Failed to fetch menu list by restaurant");
    return [];
  }
};

// 메뉴 생성 API
export const createMenu = async (menuData: Record<string, unknown>, menuImage: Blob | File | null) => {
  const restaurantId = getRestaurantId();
  const formData = new FormData();
  appendMenuDataToFormData(formData, { ...menuData, restaurantId }, restaurantId, "menuRegisterRequestDto");

  const imageFile = prepareImageFile(menuImage);
  if (imageFile) {
    formData.append("menuImage", imageFile);
  }

  return await authClientInstance
    .post("/api/menus", formData, { headers: { "Content-Type": "multipart/form-data" }, timeout: 40000 })
    .then((response) => response.data)
    .catch((error) => handleApiError(error, "Failed to register menu"));
};

// 메뉴 수정 API
export const updateMenu = async (menuId: string, menuData: Record<string, unknown>, menuImage: Blob | File | null) => {
  const restaurantId = getRestaurantId();
  const formData = new FormData();
  appendMenuDataToFormData(formData, menuData, restaurantId, "menuEditRequestDto");

  const imageFile = prepareImageFile(menuImage);
  if (imageFile) {
    formData.append("menuImage", imageFile);
  }

  return await authClientInstance
    .patch("/api/menus/" + menuId, formData, { headers: { "Content-Type": "multipart/form-data" } })
    .then((response) => response.data)
    .catch((error) => handleApiError(error, "Failed to update menu"));
};

// 메뉴 삭제 API
export const deleteMenu = async (menuId: number) => {
  return await authClientInstance
    .delete("/api/menus/" + menuId)
    .then((response) => response.data)
    .catch((error) => handleApiError(error, "Failed to delete menu"));
};

// 이미지 처리 API 호출 함수
export const editImage = async (imageFile: Blob | File, timeout: number = 3000000): Promise<Blob | void> => {
  const ngrokBaseUrl = import.meta.env.VITE_NGROK_BASE_URL;

  if (!ngrokBaseUrl) {
    console.error("Ngrok URL is not configured.");
    return;
  }

  const formData = new FormData();
  formData.append("file", imageFile);

  try {
    return await fetchWithTimeout(ngrokBaseUrl + "/edit-image", {
      method: "POST",
      body: formData,
    }, timeout).then((response) => response.blob());
  } catch (error) {
    console.error("Failed to edit image:", error);
  }
};

// fetchWithTimeout 함수 정의 (타임아웃 처리)
const fetchWithTimeout = async (url: string, options: RequestInit, timeout: number): Promise<Response> => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout); // timeout 이후 요청 취소

  const response = await fetch(url, {
    ...options,
    signal: controller.signal
  });
  clearTimeout(id); // 요청 완료 시 타이머 클리어
  return response;
};