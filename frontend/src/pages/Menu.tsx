import { Fragment, useEffect, useState } from "react";
import "./Menu.css";
import { API_URL } from "../api";

type MenuItem = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  category: string;
};

// A note shown once at the start of a category, instead of on every item.
const CATEGORY_NOTES: Record<string, string> = {
  Paninis: "All our paninis come with cheese and a mayo-based sauce.",
};

function Menu() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/menu`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load menu");
        }

        return response.json();
      })
      .then((data) => {
        setMenu(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load the menu.");
        setLoading(false);
      });
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(menu.map((item) => item.category))),
  ];

  const filteredMenu =
    selectedCategory === "All"
      ? menu
      : menu.filter((item) => item.category === selectedCategory);

  if (loading) {
    return (
      <main className="menu-page-state">
        <p>Loading our menu...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="menu-page-state">
        <p>{error}</p>
      </main>
    );
  }

  return (
    <main className="menu-page">
      {/* Header */}
      <section className="menu-header">
        <p className="menu-eyebrow">FINNIESTON FEZ</p>

        <h1>Our Menu</h1>

        <p>
          Moroccan flavours, Fez favourites and coffee creations made for
          sharing.
        </p>
      </section>

      {/* Categories */}
      <div className="category-bar">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "category-button selected"
                : "category-button"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu */}
      <section className="menu-grid">
        {filteredMenu.map((item, index) => {
          const isFirstInCategory =
            index === 0 || filteredMenu[index - 1].category !== item.category;
          const note = isFirstInCategory
            ? CATEGORY_NOTES[item.category]
            : undefined;

          return (
            <Fragment key={item.id}>
              {isFirstInCategory && index > 0 && (
                <hr className="category-divider" />
              )}
              {note &&<p className="category-note">{note}</p>}
              <article className="menu-card">
                <div className="menu-card-top">
                  <h2>{item.name}</h2>

                  <span className="menu-price">£{item.price.toFixed(2)}</span>
                </div>

                {item.description && (
                  <p className="menu-description">{item.description}</p>
                )}
              </article>
            </Fragment>
          );
        })}
      </section>
    </main>
  );
}

export default Menu;
