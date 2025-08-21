import { APi } from "../APICALL/ApiClient";

export const createProduct = async (productData) => {
  try {
    const formData = new FormData();
    for (const key in productData) {
      formData.append(key, productData[key]);
    }

    const response = await APi.post('/product/create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
      withCredentials: true,
    });

    return response.data;

  } catch (error) {
    return {
      success: false,
      status: error.response?.status,
      message: error.response?.data?.message || 
              (error.response?.status === 403 
                ? "You don't have permission to access this resource" 
                : 'Failed to create product')
    };
  }
};


export const getProducts = async () => {
  try {
    const response = await APi.get("/product/all");
    return {
      success: true,
      products: response.data.products || response.data || []
    };
  } catch (error) {
      return {
      success: false,
      status: error.response?.status,
      message: error.response?.data?.message || 
             (error.response?.status === 403 
               ? "You don't have permission to access this resource" 
               : 'Failed to fetch products')
    };
  }
};

export const updateProduct = async (uuid, formData) => {
  try {
    
    
  

    const response = await APi.put(`/product/update/${uuid}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return {
      success: true,
      product: response.data.product,
    };
  } catch (error) {
    console.error('[updateProduct] Error:', error.response?.data || error.message);
    return {
      success: false,
      status: error.response?.status,
      message: error.response?.data?.message || 'Failed to update product',
    };
  }
};


export const deleteProduct = async (uuid) => {
  try {
    await APi.delete(`/product/delete/${uuid}`);
    return {
      success: true,
      uuid: uuid
    };
  } catch (error) {
     return {
      success: false,
      status: error.response?.status,
      message: error.response?.data?.message || 
             (error.response?.status === 403 
               ? "You don't have permission to access this resource" 
               : 'Failed to delete product')
    };
  }
};