import { authClientInstance } from "@/utils/http-client";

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
    return new File([image], 'decorated_image.png', { type: 'image/png' });
  }
  if (!['image/jpeg', 'image/png', 'image/gif'].includes(image.type)) {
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
    new Blob([JSON.stringify({ ...data, restaurantId })], { type: 'application/json' })
  );
};

// API 엔드포인트 상수
const API_BASE_URL = import.meta.env.VITE_REST_API_URL;

// 카테고리 조회 API
export const fetchCategories = async (): Promise<{ menuCategoryId: number; menuCategoryName: string }[]> => {
  const restaurantId = getRestaurantId();
  try {
    const response = await authClientInstance.get(`${API_BASE_URL}/api/public/restaurants/${restaurantId}/menu-categories`);
    return response.data.data.menuCategories; 
  } catch (error) {
    handleApiError(error, 'Failed to fetch categories');
    return []; // 에러 발생 시 빈 배열 반환
  }
};

// 카테고리 생성 API
export const createCategory = async (categoryName: string): Promise<unknown> => {
  const restaurantId = getRestaurantId();
  try {
    const response = await authClientInstance.post(`${API_BASE_URL}/api/menu-categories`, {
      menuCategoryName: categoryName,
      restaurantId,
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to register category');
  }
};

// 카테고리 수정 API
export const updateCategory = async (categoryId: number, categoryName: string): Promise<unknown> => {
  try {
    const response = await authClientInstance.patch(`${API_BASE_URL}/api/menu-categories/${categoryId}`, {
      menuCategoryName: categoryName,
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to update category');
  }
};

// 카테고리 삭제 API
export const deleteCategory = async (categoryId: number): Promise<unknown> => {
  try {
    const response = await authClientInstance.delete(`${API_BASE_URL}/api/menu-categories/${categoryId}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'Failed to delete category');
  }
};

// // 메뉴 생성 API
// export const createMenu = async (
//   menuData: Record<string, unknown>,
//   menuImage: Blob | File | null
// ): Promise<unknown> => {
//   const restaurantId = getRestaurantId();
//   const formData = new FormData();
//   appendMenuDataToFormData(formData, menuData, restaurantId, 'menuRegisterRequestDto');

//   const imageFile = prepareImageFile(menuImage);
//   if (imageFile) {
//     formData.append('menuImage', imageFile);
//   }

//   try {
//     const response = await authClientInstance.post(API_ENDPOINTS.MENUS, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' },
//       timeout: 40000,
//     });
//     return response.data;
//   } catch (error) {
//     handleApiError(error, 'Failed to register menu');
//   }
// };

// // 메뉴 수정 API
// export const updateMenu = async (
//   menuId: string,
//   menuData: Record<string, unknown>,
//   menuImage: Blob | File | null
// ): Promise<unknown> => {
//   const restaurantId = getRestaurantId();
//   const formData = new FormData();
//   appendMenuDataToFormData(formData, menuData, restaurantId, 'menuEditRequestDto');

//   const imageFile = prepareImageFile(menuImage);
//   if (imageFile) {
//     formData.append('menuImage', imageFile);
//   }

//   try {
//     const response = await authClientInstance.patch(`${API_ENDPOINTS.MENUS}/${menuId}`, formData, {
//       headers: { 'Content-Type': 'multipart/form-data' },
//     });
//     return response.data;
//   } catch (error) {
//     handleApiError(error, 'Failed to update menu');
//   }
// };

// // 메뉴 삭제 API
// export const deleteMenu = async (menuId: string): Promise<unknown> => {
//   try {
//     const response = await authClientInstance.delete(`${API_ENDPOINTS.MENUS}/${menuId}`);
//     return response.data;
//   } catch (error) {
//     handleApiError(error, 'Failed to delete menu');
//   }
// };

// // 이미지 처리 API 호출
// export const editImage = async (imageFile: Blob | File): Promise<Blob | void> => {
//   const ngrokBaseUrl = process.env.REACT_APP_NGROK_BASE_URL;

//   if (!ngrokBaseUrl) {
//     console.error('Ngrok URL is not configured.');
//     return;
//   }

//   const formData = new FormData();
//   formData.append('file', imageFile);

//   try {
//     const response = await fetch(`${ngrokBaseUrl}/edit-image`, {
//       method: 'POST',
//       body: formData,
//     });
//     return await response.blob();
//   } catch (error) {
//     handleApiError(error, 'Failed to edit image');
//   }
// };
