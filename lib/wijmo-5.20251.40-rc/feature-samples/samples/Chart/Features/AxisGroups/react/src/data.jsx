import { CollectionView, SortDescription, PropertyGroupDescription, } from "@mescius/wijmo";
function getData() {
    const categories = [
        'Electronics',
        'Computers & Tablets'
    ];
    const subCategories = [
        ['Camera', 'Headphones', 'Cell Phones'],
        ['Desktops', 'Laptops', 'Tablets']
    ];
    const products = [
        [
            ['Digital', 'Film', 'Lenses', 'Video', 'Accessories'],
            ['Earbud', 'Over-ear', 'On-ear', 'Bluetooth', 'Noise-cancelling', 'Audiophile headphones'],
            ['Cell Phones', 'Accessories'],
        ],
        [
            ['All-in-ones', 'Minis', 'Towers'],
            ['2 in 1', 'Traditional'],
            ['iOS', 'Android', 'Windows']
        ]
    ];
    let data = [];
    for (let i = 0; i < categories.length; i++) {
        for (let j = 0; j < subCategories[i].length; j++) {
            for (let k = 0; k < products[i][j].length; k++) {
                data.push({
                    id: i,
                    category: categories[i],
                    subCategory: subCategories[i][j],
                    product: products[i][j][k],
                    sales: Math.random() * 100,
                });
            }
        }
    }
    //
    return data;
}
export const view = new CollectionView(getData(), {
    sortDescriptions: [new SortDescription("sales", false)],
    groupDescriptions: [
        new PropertyGroupDescription("category"),
        new PropertyGroupDescription("subCategory"),
    ],
});
