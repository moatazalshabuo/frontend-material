export const getStatusColor = (status: any) => {
    switch (status?.toLowerCase()) {
        case 'pending':
            return {
                bg: 'bg-amber-50',
                text: 'text-amber-700',
                border: 'border-amber-200',
                dot: 'bg-amber-500'
            };
        case 'active':
            return {
                bg: 'bg-green-50',
                text: 'text-green-700',
                border: 'border-green-200',
                dot: 'bg-green-500'
            };
        case 'inactive':
            return {
                bg: 'bg-red-50',
                text: 'text-red-700',
                border: 'border-red-200',
                dot: 'bg-red-500'
            };
        default:
            return {
                bg: 'bg-gray-50',
                text: 'text-gray-700',
                border: 'border-gray-200',
                dot: 'bg-gray-500'
            };
    }
};
export  const getStatusText = (status:any) => {
    switch(status?.toLowerCase()) {
      case 'pending':
        return 'Pending';
      case 'active':
        return 'Active';
      case 'inactive':
        return 'Inactive';
      default:
        return 'Unknown';
    }
  };

