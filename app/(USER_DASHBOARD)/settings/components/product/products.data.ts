// Demo product records. Not rendered on live routes; used for `?preview=default`
// review and as the shape the backend should return.
export interface ProductPrice {
  id: string;
  product: string;
  sellingPrice: string;
  costPrice: string;
  margin: string;
  onHand: string;
}

export const products: ProductPrice[] = [
  {
    id: "rice",
    product: "Rice",
    sellingPrice: "₦89,462",
    costPrice: "₦85,470",
    margin: "4%",
    onHand: "60",
  },
  {
    id: "beans",
    product: "Beans",
    sellingPrice: "₦65,460",
    costPrice: "₦62,271",
    margin: "5%",
    onHand: "40",
  },
  {
    id: "palm-oil",
    product: "Palm oil",
    sellingPrice: "₦65,460",
    costPrice: "₦62,271",
    margin: "5%",
    onHand: "40",
  },
  {
    id: "flour",
    product: "Flour",
    sellingPrice: "₦65,460",
    costPrice: "₦62,271",
    margin: "5%",
    onHand: "40",
  },
  {
    id: "sugar",
    product: "Sugar",
    sellingPrice: "₦65,460",
    costPrice: "₦62,271",
    margin: "5%",
    onHand: "40",
  },
];
