
import type ICategoryItem from "./ICategoryItem";

export default interface ICategory
{
    id: string;
    title: string;
    items: ICategoryItem[];
}
