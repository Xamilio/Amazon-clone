import type IPagination from "../../pagination/model/IPagination";
import type IProduct from "./IProduct";

export default interface ISection {
    id:          string,
    slug:        string,
    title:       string,
    description: string,
    products:    IProduct[],
    pagination?: IPagination,
}