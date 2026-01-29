import Category from "./category.model";
import slugify from "slugify";

interface CreateCategoryPayload {
  id?: string;
  slug?: string;
  name: string;
  image?: string;
}

export const createCategory = async (data: CreateCategoryPayload) => {
  const { name, image } = data;

  if (!name) {
    throw new Error("Category name is required");
  }

  const exists = await Category.findOne({ name });
  if (exists) {
    throw new Error("Category already exists");
  }

  const category = await Category.create({
    name,
    slug: slugify(name, { lower: true }),
    image: image || null,
  });

  return category;
};

export const getAllCategories = async () => {
  return Category.find().sort({ createdAt: -1 });
};

export const updateCategory = async (
  id: string,
  data: { name?: string; image?: string },
) => {
  const category = await Category.findById(id);
  if (!category) throw new Error("Category not found");

  if (data.name) {
    category.name = data.name;
    category.slug = slugify(data.name, { lower: true });
  }

  if (data.image !== undefined) {
    category.image = data.image;
  }

  await category.save();
  return category;
};

export const deleteCategory = async (id: string) => {
  const category = await Category.findByIdAndDelete(id);
  if (!category) throw new Error("Category not found");
};
