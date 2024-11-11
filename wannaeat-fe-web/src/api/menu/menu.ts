import { authClientInstance } from "@/utils/http-client";

// restaurantId를 가져오는 공통 함수
const getRestaurantId = (): string | null => {
  return window.localStorage.getItem("restaurantId");
};

// 공통 에러 핸들링 함수
const handleApiError = (error: unknown, message: string): void => {
  console.error(`${message}:`, error);
  throw error;
};

// 이미지 파일 유효성 검사 및 변환 함수
const prepareImageFile = (image: Blob | File | null): File | Blob | null => {
  if (image && image instanceof Blob && !(image instanceof File)) {
    return new File([image], 'decorated_image.png', { type: 'image/png' });
  }
  return image;
};

// 카테고리 생성 API
export const createCategory = async (categoryName: string): Promise<unknown> => {
  const restaurantId = getRestaurantId();
  try {
    const response = await authClientInstance.post(`/api/menu-categories`, {
      restaurantId,
      menuCategoryName: categoryName,
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to register category');
  }
};

// 카테고리 수정 API
export const updateCategory = async (categoryId: string, categoryName: string): Promise<unknown> => {
  try {
    const response = await authClientInstance.patch(`/api/menu-categories/${categoryId}`, {
      menuCategoryName: categoryName,
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to update category');
  }
};

// 카테고리 삭제 API
export const deleteCategory = async (categoryId: string): Promise<unknown> => {
  try {
    const response = await authClientInstance.delete(`/api/menu-categories/${categoryId}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to delete category');
  }
};

// 메뉴 생성 API
export const createMenu = async (
  menuData: Record<string, unknown>,
  menuImage: Blob | File | null
): Promise<unknown> => {
  const restaurantId = getRestaurantId();
  const formData = new FormData();
  formData.append(
    'menuRegisterRequestDto',
    new Blob([JSON.stringify({ ...menuData, restaurantId })], { type: 'application/json' })
  );

  const imageFile = prepareImageFile(menuImage);
  if (imageFile && ['image/jpeg', 'image/png', 'image/gif'].includes(imageFile.type)) {
    formData.append('menuImage', imageFile);
  } else if (menuImage) {
    console.warn('Unsupported image format');
  }

  try {
    const response = await authClientInstance.post(`/api/menus`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 40000,
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to register menu');
  }
};

// 메뉴 수정 API
export const updateMenu = async (
  menuId: string,
  menuData: Record<string, unknown>,
  menuImage: Blob | File | null
): Promise<unknown> => {
  const restaurantId = getRestaurantId();
  const formData = new FormData();
  formData.append(
    'menuEditRequestDto',
    new Blob([JSON.stringify({ ...menuData, restaurantId })], { type: 'application/json' })
  );

  const imageFile = prepareImageFile(menuImage);
  if (imageFile && ['image/jpeg', 'image/png', 'image/gif'].includes(imageFile.type)) {
    formData.append('menuImage', imageFile);
  } else if (menuImage) {
    console.warn('Unsupported image format');
  }

  try {
    const response = await authClientInstance.patch(`/api/menus/${menuId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to update menu');
  }
};

// 메뉴 삭제 API
export const deleteMenu = async (menuId: string): Promise<unknown> => {
  try {
    const response = await authClientInstance.delete(`/api/menus/${menuId}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to delete menu');
  }
};

// 이미지 처리 API 호출
export const editImage = async (imageFile: Blob | File): Promise<Blob | void> => {
  const ngrokBaseUrl = process.env.REACT_APP_NGROK_BASE_URL;

  if (!ngrokBaseUrl) {
    console.error('Ngrok URL is not configured.');
    return;
  }

  const formData = new FormData();
  formData.append('file', imageFile);

  try {
    const response = await fetch(`${ngrokBaseUrl}/edit-image`, {
      method: 'POST',
      body: formData,
    });
    return await response.blob();
  } catch (error) {
    handleApiError(error, 'Failed to edit image');
  }
};