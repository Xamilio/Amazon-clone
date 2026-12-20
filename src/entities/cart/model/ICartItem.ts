import type IProductVersion from "../../section/model/IProductVersion";

export default interface ICartItem {
    id: string,
    productVersion: IProductVersion,
    quantity: number,
    price: number,
}
