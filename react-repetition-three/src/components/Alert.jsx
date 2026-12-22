export const Alert = ({ children, type = "success" }) => {
  return <div style={{backgroundColor: type === "success" ? 'white' : 'red', width: '30%'}}>{children}</div>;
};
