import { APi } from "../APICALL/ApiClient";


export const Login = async (credentials) => {
  try {
    const response = await APi.post("/user/login", credentials);
    

    
    if (!response.data.user || !response.data.user.token) {
      return {
        success: false,
        message: "Invalid response structure",
      };
    }

    return {
      success: true,
      token: response.data.user.token, 
      user: response.data.user,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Login Failed",
    };
  }
};

