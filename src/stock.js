export function verifierStock (stock, produitId, quantite) {
  // entier strictement positif obligatoire
  if (!Number.isInteger(quantite) || quantite <= 0) {
    throw new Error('Quantité invalide')
  }
  if (!Object.hasOwn(stock, produitId)) {
    throw new Error('Produit inconnu')
  }
  return quantite <= stock[produitId]
}