import { ProductsType } from "@/types";
import Categories from "./Categories";
import ProductCard from "./ProductCard";
import Link from "next/link";
import Filter from "./Filter";
import ProductCardNew from "@/components/ProductCardNew";

// TEMPORARY
const products: ProductsType = [
  {
    id: 1,
    name: "Majoon Al-Sakoon",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 3000,
    originalPrice: 4500,
    isLowStock: false,
    benefits: [
      "Calms the Mind & Nerves ",
      "Eases Anxiety & Stress",
      "Supports Emotional Stability ",
      "Improves Focus & Mental Clarity",
      "Promotes Restful Sleep ",
      "100% Herbal & Safe ",
    ],
    ingredients: ["Shea Butter", "Aloe Vera", "Vitamin E", "Jojoba Oil"],
    images: ["/majoon-al-sakoon.jpg"],
  },
  {
    id: 2,
    name: "Majoon Qudrat Al-Asad",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 3500,
    originalPrice: 5000,
    isLowStock: true,
    benefits: [
      "Naturally boosts stamina and performance during intimacy",
      "Eliminates tiredness, laziness, and body weakness",
      "Strengthens nerves and restores body energy",
      "Keeps the body active and energetic with regular use",
    ],
    ingredients: ["Shea Butter", "Aloe Vera", "Vitamin E", "Jojoba Oil"],
    images: ["/qudrat-al-asad.jpg"],
  },
];

const ProductList = ({ category,params }: { category: string, params:"homepage" | "products" }) => {
  return (
    <div className="w-full">
      {/* <Categories /> || grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12 */}
      {params === "products" && <Filter/>}
      <div className="">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Link
        href={category ? `/products/?category=${category}` : "/products"}
        className="flex justify-end mt-4 underline text-sm text-gray-500"
      >
        View all products
      </Link>
    </div>
  );
};

export default ProductList;
