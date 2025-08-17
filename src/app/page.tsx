import ProductList from "@/components/ProductList";
import Image from "next/image";
import ProductCardNew from "@/components/ProductCardNew";

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category;
  return (
    <div className="">
      <div className="relative aspect-[3/1] mb-12">
        <Image className="rounded-lg" src="/featured.jpg" alt="Featured Product" fill />
      </div>
      <ProductList category={category} params="homepage"/>
    </div>
  );
};

export default Homepage;
