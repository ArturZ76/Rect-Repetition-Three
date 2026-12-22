export const NameList = () => {
  const names = ["Bruce", "Clark", "Diana"];


  //anti-patters: using index as a key - it represent position not the item itself
  //only when list is static, not filtered or reordered
  const nameList = names.map((name, index) => <h2 key={index}>{name}</h2>);

  return <div>{nameList}</div>;
};
