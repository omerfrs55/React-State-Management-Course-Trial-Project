import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "./index.css";
import Header from "../components/Header";
import AddItemForm from "../components/AddItemForm";

import FilterButton from "../components/FilterButton";
import ListItems from "../components/ListItems";
import { useState } from "react";

const urunler = [
  { id: 1, name: "Yumurta", completed: true },
  { id: 2, name: "Peynir", completed: true },
  { id: 3, name: "Zeytin", completed: false },
  { id: 4, name: "Elma", completed: false },
  { id: 5, name: "Armut", completed: true },
];

export default function App() {
  const [items, setItems] = useState(urunler);
  const [filterButton, setFilterButton] = useState("all");

  function handleAddItems(item) {
    setItems((items) => [...items, item]);
    setFilterButton("all"); // koymamızın sebebi yeni bir şey eklenince completed yada ıncomplete den direkt all a atmasını sağlamak

    // { id: 1, name: "Yumurta", completed: true },{ id: 2, name: "Peynir", completed: true },
  }

  function handleDeleteItems(id) {
    setItems((items) => items.filter((i) => i.id != id));
  }

  function handleUpdateItem(id) {
    const updatedItems = (items) =>
      items.map((item) =>
        item.id == id ? { ...item, completed: !item.completed } : item
      );
    setItems(updatedItems);
  }

  function handleClearItems() {
    setItems([]);
  }

  return (
    <div className="container">
      <Header />
      <AddItemForm onAddItem={handleAddItems} />
      {items.length > 0 && (
        <FilterButton
          filterButton={filterButton}
          setFilterButton={setFilterButton}
          onClearItems={handleClearItems}
        />
      )}

      <ListItems
        items={items}
        onDeleteItem={handleDeleteItems}
        onUpdateItem={handleUpdateItem}
        filterButton={filterButton}
      />
    </div>
  );
}
