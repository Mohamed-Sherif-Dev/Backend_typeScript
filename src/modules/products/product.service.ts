import slugify from "slugify";
import Product from "./product.model";
import categoryModel from "../categories/category.model";

interface CreateProductPayload {
  id?: string;
  name: string;
  slug?: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  category: string;
}

interface ProductSerchQuery {
  search?: string;
  exact?: string;
  sort?: string;
  order?: "asc" | "desc";
}

export const createProduct = async (data: CreateProductPayload) => {
  const { name, description, price, stock, image, category } = data;

  // basic validation
  if (!name || !description || price < 0 || stock < 0) {
    throw new Error("Invalid product data");
  }

  // check if category exists
  const categoryExists = await categoryModel.findById(category);
  if (!categoryExists) {
    throw new Error("Category not found");
  }

  // product slug
  const slug = data.slug ? slugify(data.slug) : slugify(name);

  // create product
  const newProduct = await Product.create({
    name,
    slug,
    description,
    price,
    stock,
    image,
    category,
  });
  return newProduct;
};

export const getAllProducts = async () => {
  const products = await Product.find({ isActive: true })
    .populate("category", "name slug")
    .sort({ createdAt: -1 });

  return products;
};

export const getProductById = async (id: string) => {
  const product = await Product.findOne({
    _id: id,
    isActive: true,
  }).populate("category", "name slug");

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

export const updateProduct = async (id: string, data: CreateProductPayload) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new Error("Product not found");
  }

  if (data.category) {
    const categoryExists = await categoryModel.findById(data.category);
    if (!categoryExists) {
      throw new Error("Category not found");
    }
    product.category = data.category as any;
  }
  if (data.name) {
    product.name = data.name;
    product.slug = slugify(data.name, { lower: true });
  }

  if (data.description !== undefined) {
    product.description = data.description;
  }

  if (data.price !== undefined) {
    product.price = data.price;
  }

  if (data.stock !== undefined) {
    product.stock = data.stock;
  }

  if (data.image !== undefined) {
    product.image = data.image;
  }

  await product.save();
  return product;
};

export const deleteProdects = async (id: string) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new Error("Product not found");
  }
  product.isActive = false;
  await product.save();
  return product;
};

export const getAllProduactSerch = async (query: ProductSerchQuery) => {
  const filter: any = { isActive: true };

  if (query.search) {
    filter.name = new RegExp(`^${query.search.trim()}$`, "i");
  } else{
    filter.name = { $regex: query.search, $options: "i" };
  }

  let sortOption: any = { createdAt: -1 }; // default sort by createdAt desc

  if (query.sort) {
    sortOption = { [query.sort]: query.order === "asc" ? 1 : -1 };
  }

  const products = await Product.find(filter)
    .populate("category", "name slug")
    .sort(sortOption);

  return products;
};
