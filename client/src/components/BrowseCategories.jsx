import SectionHeading from "./SectionHeading.jsx";
import CategoryCard from "./CategoryCard.jsx";
import StaggerGroup from "./StaggerGroup.jsx";
import StaggerItem from "./StaggerItem.jsx";
import { categories } from "../data/categories.js";
import { popIn } from "../utils/animations.js";

export default function BrowseCategories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <SectionHeading
        title="Browse by Category"
        subtitle="Find jobs in your preferred field."
        linkText="View More Categories"
        linkTo="/jobs"
      />

      <StaggerGroup className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => (
          <StaggerItem
            key={category.id}
            variants={popIn}
            hover={{ scale: 1.05 }}
          >
            <CategoryCard {...category} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}