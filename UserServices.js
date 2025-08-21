import { APi } from "../APICALL/ApiClient";


export const getUsers= async () => {
  try {
    const response = await APi.get("/user/allUsers");
    console.log(response)

    return {
      success: true,
      users: response.data || []
    };
  } catch (error) {
      return {
      success: false,
      status: error.response?.status,
      message: error.response?.data?.message || 
             (error.response?.status === 403 
               ? "You don't have permission to access this resource" 
               : 'Failed to fetch Users')
    };
  }
};