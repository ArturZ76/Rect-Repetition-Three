import { MenuItem } from "./MenuItem";

export const Menu = () => {
  const handleOrder = (name, price) => {
    alert(`You ordered ${name} for price ${price}`);
  };
  return (
    <div>
      <h2>Our Menu</h2>
      <MenuItem name="pizza" price={12} onOrder={handleOrder} />
      <MenuItem name="burger" price={8} onOrder={handleOrder} />
      <MenuItem name="chips" price={4} onOrder={handleOrder} />
    </div>
  );
};
