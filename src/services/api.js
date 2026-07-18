export const BASE_URL = "https://fakestoreapi.com";
//جلب المنتجات
export const getProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) {
      throw new Error("failed");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }};
//جلب المنتج حسب المعرف
  export const getProductById = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/products/${id}`);
      if (!response.ok) {
        throw new Error("failed");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching product:", error);
      throw error;
    }
  };
  //تسجيل الدخول
  export const loginUserData = async ({ username, password }) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          'Accept': 'application/json'
        },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) {
        throw new Error("Login failed");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error logging in:", error);
      throw error;
    }
  };
  //إنشاء حساب مستخدم
  export const signUpUserData = async ({ username, email, password }) => {
    try {
      const response = await fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          'Accept': 'application/json'},
        body: JSON.stringify({ username, email, password })
      });
        if (!response.ok) {
            throw new Error("Sign up failed");
        }
        const data = await response.json();
        return data;
    }
    catch(error){
        console.error("Error signing up:", error);
        throw error;
    }};
