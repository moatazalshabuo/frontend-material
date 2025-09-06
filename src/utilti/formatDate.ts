export const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

export const formatDateTime = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

export function daysBetweenNowAnd(dateString: string): number {
  const now = new Date();
  const targetDate = new Date(dateString);

  // Calculate difference in milliseconds
  const diffMs = targetDate.getTime() - now.getTime();

  // Convert ms → days
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  return diffDays;
}

export function mounthBetweenNowAnd(dateString: string): number {
  const now = new Date();
  const targetDate = new Date(dateString);

  // Calculate difference in milliseconds
  const diffMs = targetDate.getTime() - now.getTime();

  // Convert ms → days
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24 * 30));

  return diffDays;
}