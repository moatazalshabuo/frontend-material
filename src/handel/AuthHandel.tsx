import axios from "axios";

export const handleError = (error: any) => {
    
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const message = error.response?.data?.message || "Unexpected error";

    // 🔒 إذا كانت الجلسة انتهت
    if (status === 401) {
      // يمكنك حذف التوكن مثلاً:
      localStorage.removeItem("token");

      // ✅ الأفضل إعادة التوجيه فعليًا بدل pushState فقط
      // window.location.href = "/signin";
      return "There is problome ";
    }

    // 📣 عرض رسالة الخطأ إن وجدت
    return message;
  } else {
    // خطأ غير متعلق بـ Axios
    console.error("Unexpected error:", error);
    return `Unexpected error: ${error}`;
  }
};
