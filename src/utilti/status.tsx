import Badge from "../components/ui/badge/Badge";

export const getStatusBadgeRequest = (status: string) => {
  switch (status) {
    case "pending":
      return <Badge color="warning" size="sm">Pending</Badge>;
    case "approved":
      return <Badge color="success" size="sm">Approved</Badge>;
    case "rejected":
      return <Badge color="error" size="sm">Rejected</Badge>;
    case "in_progress":
      return <Badge color="info" size="sm">In Progress</Badge>;
    case "completed":
      return <Badge color="success" size="sm">Completed</Badge>;
    case "cancelled":
      return <Badge color="error" size="sm">Cancelled</Badge>;

    case "sale":
      return <Badge color="success" size="sm">For Sale</Badge>;
    case "borrow":
      return <Badge color="error" size="sm">For Borrowing</Badge>;

    default:
      return <Badge color="info" size="sm">Not Assigned</Badge>;
  }
};
