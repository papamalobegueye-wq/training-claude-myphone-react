// type Role = "admin" | "user" | "guest";

export interface Produit {
    nom: string;
    prix: number;
    categorie: string;
};

type ProduitEnPromo = Produit & {
    reduction: number 
}


function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}
const produit: Produit = {nom: "Clavier", prix: 50, categorie: "Tech" };
const prix = getProperty(produit, "prix");
console.log(prix);
