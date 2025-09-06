export const getPageNumber = (url: string | null): number | null => {
  if (!url) return null;

  try {
    const urlObj = new URL(url);
    const pageParam = urlObj.searchParams.get("page");
    return pageParam ? parseInt(pageParam) : null;
  } catch (e) {
    return null;
  }
};

export const DateFormate = (date:string)=>{
  try{
return new Date(date).toLocaleDateString("en-GB", {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric'
                });
  }catch(e){
    return "N/A"
  }
  
}
export const customColors = {
  primary: "#F1C04B",        // الذهبي - لون الشعار
  secondary: "#1E293B",      // رمادي داكن
  background: "#F9FAFB",     // خلفية فاتحة
  textPrimary: "#111827",    // نص رئيسي
  textSecondary: "#6B7280",  // نص ثانوي
  success: "#10B981",        // نجاح
  error: "#EF4444",          // خطأ
  warning: "#F97316",        // تحذير
};