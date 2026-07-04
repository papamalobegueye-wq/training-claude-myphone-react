import type { Produit } from "./exercice2"

class Panier {
    private produits: Produit[] = [];

    ajouterProduits(p: Produit): void {
        this.produits.push(p)
    }

    total(): number {
        return this.produits.reduce((acc, p) => acc + p.prix, 0)
    }

    affiche(): string {
        return this.produits.map(p => p.nom).join(", ")
    }
}




function FiltrerParCategorie(produits: Produit[], categorie: string): Produit[] {
    return [...produits.filter(p => p.categorie === categorie)]
}

const MonPanier = new Panier()
MonPanier.ajouterProduits({ nom: "Clavier", prix: 50, categorie: "Tech" });
MonPanier.ajouterProduits({ nom: "Souris", prix: 30, categorie: "Tech" });
MonPanier.ajouterProduits({ nom: "Cahier", prix: 5, categorie: "Bureau" });

console.log("Total:", MonPanier.total())
console.log("Produit:", MonPanier.affiche());

const techProduits = FiltrerParCategorie(
    [
        { nom: "Clavier", prix: 50, categorie: "Tech" },
        { nom: "Cahier", prix: 5, categorie: "Bureau" }
    ],
    "Tech"
)
console.log("Filtré:", techProduits)