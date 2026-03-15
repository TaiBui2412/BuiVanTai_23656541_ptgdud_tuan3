export default function StatusBadge({ status }) {
  const getStatusColor = () => {
    switch (status) {
      case "online":
        return "green";
      case "offline":
        return "gray";
      case "busy":
        return "red";
    }
  };

  const style = {
    padding: "8px 16px",
    borderRadius: "20px",
    backgroundColor: getStatusColor(),
    display: "block",
    minWidth: "80px",
    textAlign: "center",
    fontWeight: "bold",
    margin : "5px"
  };

  return <span style={style}>{status}</span>;
}
