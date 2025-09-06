import Badge from "../components/ui/badge/Badge";

 export const getStatusBadge = (status: string) => {
    switch (status) {
      case "sale":
        return <Badge color="success" size="sm">Sale</Badge>;
      case "borrow":
        return <Badge color="error" size="sm">Borrowing</Badge>;

      default:
        return <Badge color="info" size="sm">Not Assigment</Badge>;
    }
  };