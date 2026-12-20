import type IProductVersion from "./IProductVersion";

export default interface IProduct {
    id:          string, 
    title:       string,
    description?:string;
    rating:      number,
    ratingCnt:   number,
    salesCnt:    number,
    banner?:     string,
    imageUrl:    string,
    versions:    IProductVersion[],
    slug?:       string,
}