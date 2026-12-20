import sections from "../../section/api/ApiMock";
import type IProduct from "../../section/model/IProduct";

export default class ProductApi {
    static getBySlugOrId(slugOrId: string): Promise<IProduct | undefined> {
        return new Promise((resolve) => {
            setTimeout(() => {
                for (const section of sections) {
                    for (const product of section.products) {
                        if (product.id == slugOrId || product.slug == slugOrId) {
                            resolve(product);
                            return;
                        }
                    }
                }
                resolve(undefined);
            }, 600);
        });
    }
}
