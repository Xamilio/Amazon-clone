import type ICategory from "../ICategory";

export default class CategoryApi {
    static #cache: ICategory[] | null = null;


    static getAll(): Promise<ICategory[]>{
      return new Promise<ICategory[]>((resolve, reject) => {
        if(CategoryApi.#cache != null){
            resolve(CategoryApi.#cache);
        }
        else {
        setTimeout(() => {
            CategoryApi.#cache = categories;
            resolve(categories)
        }, 600);
     }
  });
 }
}

const categories: ICategory[] = [
    {
        id: "1",
        title: "Score the top PCs & Accessories",
        items: [
            {
                id: "1-1",
                imageUrl: "/mock/1-2.jpg",
                subtitle: "Desktops",
                href: "desktops"
            },
            {
                id: "1-2",
                imageUrl: "/mock/1-1.jpg",
                subtitle: "Laptops",
                href: "laptops"
            },
            {
                id: "1-3",
                imageUrl: "/mock/1-3.jpg",
                subtitle: "Hard Drives",
                href: "hard-drives"
            },
            {
                id: "1-4",
                imageUrl: "/mock/1-4.jpg",
                subtitle: "PC Accessories",
                href: "pc-accessories"
            }
        ]
    },
    {
        id: "2",
        title: "Gear up to get fit",
        items: [
            {
                id: "2-1",
                imageUrl: "/mock/2-1.jpg",
                subtitle: "Clothing",
                href: "clothing"
            },
            {
                id: "2-2",
                imageUrl: "/mock/2-2.jpg",
                subtitle: "Trackers",
                href: "trackers"
            },
            {
                id: "2-3",
                imageUrl: "/mock/2-3.jpg",
                subtitle: "Equipment",
                href: "equipment"
            },
            {
                id: "2-4",
                imageUrl: "/mock/2-4.jpg",
                subtitle: "Deals",
                href: "deals"
            }
        ]
    },
    {
        id: "3",
        title: "Apparel under $25",
        items: [
            {
                id: "3-1",
                imageUrl: "/mock/3-1.jpg",
                subtitle: "Women",
                href: "women"
            },
            {
                id: "3-2",
                imageUrl: "/mock/3-2.jpg",
                subtitle: "Men",
                href: "men"
            },
            {
                id: "3-3",
                imageUrl: "/mock/3-3.jpg",
                subtitle: "Girls",
                href: "girls"
            },
            {
                id: "3-4",
                imageUrl: "/mock/3-4.jpg",
                subtitle: "Boys",
                href: "boys"
            }
        ]
    },
    {
        id: "4",
        title: "Fantastic Finds for Home",
        items: [
            {
                id: "4-1",
                imageUrl: "/mock/4-1.jpg",
                subtitle: "Kitchen",
                href: "kitchen"
            },
            {
                id: "4-2",
                imageUrl: "/mock/4-2.jpg",
                subtitle: "Home Decor",
                href: "home-decor"
            },
            {
                id: "4-3",
                imageUrl: "/mock/4-3.jpg",
                subtitle: "Dining",
                href: "dining"
            },
            {
                id: "4-4",
                imageUrl: "/mock/4-4.jpg",
                subtitle: "Smart Home",
                href: "smart-home"
            }
        ]
    },
    {
        id: "5",
        title: "Shop Christmas picks",
        items: [
            {
                id: "5-1",
                imageUrl: "/mock/5-1.jpg",
                subtitle: "Décor",
                href: "decor"
            },
            {
                id: "5-2",
                imageUrl: "/mock/5-2.jpg",
                subtitle: "Cards & giftwrap",
                href: "cards-giftwrap"
            },
            {
                id: "5-3",
                imageUrl: "/mock/5-3.jpg",
                subtitle: "Hosting",
                href: "hosting"
            },
            {
                id: "5-4",
                imageUrl: "/mock/5-4.jpg",
                subtitle: "Crafts & puzzles",
                href: "crafts-puzzles"
            }
        ]
    },
     {
        id: "6",
        title: "Shop holiday gift wrap",
        items: [
            {
                id: "6-1",
                imageUrl: "/mock/6-1.jpg",
                subtitle: "Greeting cards",
                href: "greeting-cards"
            },
            {
                id: "6-2",
                imageUrl: "/mock/6-2.jpg",
                subtitle: "Wrapping paper",
                href: "wrapping-paper"
            },
            {
                id: "6-3",
                imageUrl: "/mock/6-3.jpg",
                subtitle: "Gift boxes",
                href: "gift-boxes"
            },
            {
                id: "6-4",
                imageUrl: "/mock/6-4.jpg",
                subtitle: "Gift tags",
                href: "gift-tags"
            }
        ]
    }
];