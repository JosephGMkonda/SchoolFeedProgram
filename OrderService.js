import { APi } from "../APICALL/ApiClient";


export const getOrders = async () => {
  try {
    const response = await APi.get("/order/all");
    console.log(response)

    return {
      success: true,
      orderItems: response.data.orderItems || []
    };
  } catch (error) {
      return {
      success: false,
      status: error.response?.status,
      message: error.response?.data?.message || 
             (error.response?.status === 403 
               ? "You don't have permission to access this resource" 
               : 'Failed to fetch orders')
    };
  }
};






export const approveOrder = async (uuid) => {
  try {
    const response = await APi.put(`/order/approve/${uuid}`);

    return {
      success: true,
      message: response.data.message,
      approvedOrder: response.data.updatedOrder || null
    };
  } catch (error) {
    return {
      success: false,
      status: error.response?.status,
      message: error.response?.data?.message || "Failed to approve order"
    };
  }
};
