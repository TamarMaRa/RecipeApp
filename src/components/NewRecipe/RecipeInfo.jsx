
import { useState, useRef } from "react";
import "./RecipeInfo.css";

const RecipeInfo = (props) => {
  const nextId = useRef((props.initialValues?.length || 0) + 2);

  const [items, setItems] = useState(() => {
    const initialItems = props.initialValues || [];

    return [
      ...initialItems.map((value, index) => ({
        id: index + 1,
        value: value,
      })),
      {
        id: initialItems.length + 1,
        value: "",
      },
    ];
  });

  const handleChange = (id, value) => {
    const index = items.findIndex((item) => item.id === id);

    let updated;

    if (value === "" && index !== items.length - 1) {
      updated = items.filter((item) => item.id !== id);
    } else {
      updated = items.map((item) =>
        item.id === id ? { ...item, value } : item,
      );

      const lastItem = updated[updated.length - 1];

      if (lastItem.value.trim() !== "") {
        updated.push({
          id: nextId.current++,
          value: "",
        });
      }
    }

    setItems(updated);

    props.onChange(
      updated
        .filter((item) => item.value.trim() !== "")
        .map((item) => item.value.trim()),
    );
  };

  return (
    <div className="input-list-container">
      {items.map((item, index) => (
        <input
          key={item.id}
          type="text"
          placeholder={`${props.placeholder} ${index + 1}`}
          value={item.value}
          className="input-info"
          onChange={(event) =>
            handleChange(item.id, event.target.value)
          }
        />
      ))}
    </div>
  );
};

export default RecipeInfo;
