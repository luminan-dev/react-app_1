
export const Alert = ({ children, type = "error" }) => {
  return (
    <div className={`alert ${type === "success" ? "yashil" : "qizil"}`}>
      {children}
    </div>
  );
};
