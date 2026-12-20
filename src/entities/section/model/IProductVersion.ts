import type IProduct from "./IProduct";

export default interface IProductVersion {
    id:                string,
    color?:            string | null,
    titleAddon?:       string,
    descriptionAddon?: string,
    price:             number,
    stock:             number,
    imageUrl:          string,
    product?:          IProduct,
}