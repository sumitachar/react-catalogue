import React, { useState } from "react";
import {
  Page,
  Navbar,
  NavLeft,
  NavRight,
  Link,
  Icon,
  Block,
  Button,
  Popup,
  BlockTitle,
  List,
  ListInput,
  f7,
  BlockHeader,
} from "framework7-react";
import TopNavbar from "../components/TopNavbar";

const StocksPage = () => {
  const [stocks, setStocks] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    category: "",
    price: "",
  });
  const [popupOpened, setPopupOpened] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (formData.name && formData.quantity && formData.category && formData.price) {
      setStocks([...stocks, formData]);
      setFormData({ name: "", quantity: "", category: "", price: "" });
      setPopupOpened(false);
      f7.toast.create({
        text: "Stock added successfully!",
        closeTimeout: 2000,
      }).open();
    } else {
      f7.toast.create({
        text: "Please fill all required fields!",
        closeTimeout: 2000,
      }).open();
    }
  };

  return (
    <Page>
     
       <TopNavbar title="Stocks" />
      <Block strong className="text-center text-2xl text-teal-400">
        Stock Inventory
        <p className="mt-4 text-lg text-gray-600">
          Manage your stock items in the inventory.
        </p>
        <Button fill large onClick={() => setPopupOpened(true)} className="mt-4">
          Add New Stock
        </Button>
      </Block>

      {/* Stocks Table */}
      <BlockTitle>Stock Preview</BlockTitle>
      {stocks.length === 0 ? (
        <Block className="text-center text-gray-500">
          No stocks in the inventory yet.
        </Block>
      ) : (
        <Block>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-teal-100">
                  <th className="border border-gray-300 p-2 text-left">Stock Name</th>
                  <th className="border border-gray-300 p-2 text-left">Quantity</th>
                  <th className="border border-gray-300 p-2 text-left">Category</th>
                  <th className="border border-gray-300 p-2 text-left">Price</th>
                </tr>
              </thead>
              <tbody>
                {stocks.map((stock, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="border border-gray-300 p-2">{stock.name}</td>
                    <td className="border border-gray-300 p-2">{stock.quantity}</td>
                    <td className="border border-gray-300 p-2">{stock.category}</td>
                    <td className="border border-gray-300 p-2">${stock.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>
      )}

      {/* Form Modal */}
      <Popup opened={popupOpened} onPopupClose={() => setPopupOpened(false)}>
        <Page>
          <Navbar title="Add Stock">
            <NavRight>
              <Link popupClose>Close</Link>
            </NavRight>
          </Navbar>
          <Block>
            <BlockTitle>Add New Stock Item</BlockTitle>
            <List form>
              <ListInput
                label="Stock Name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Leather Jacket"
                required
              />
              <ListInput
                label="Quantity"
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="e.g., 10"
                required
              />
              <ListInput
                label="Category"
                type="select"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                placeholder="Select category"
                required
              >
                <option value="">Select Category</option>
                <option value="Fashion Wear">Fashion Wear</option>
                <option value="Bags">Bags</option>
                <option value="Accessories">Accessories</option>
                <option value="Footwear">Footwear</option>
              </ListInput>
              <ListInput
                label="Price"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="e.g., 49.99"
                required
              />
            </List>
            <Button fill onClick={handleSubmit} className="mt-4">
              Submit
            </Button>
          </Block>
        </Page>
      </Popup>
    </Page>
  );
};

export default StocksPage;