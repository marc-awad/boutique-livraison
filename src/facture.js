import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

// arrondi à 2 décimales
const arrondir = (montant) => Math.round(montant * 100) / 100

export function calculerFacture (articles, options = {}) {
  const { code, express = false } = options
  const sousTotal = arrondir(calculerTotal(articles))
  const apresRemise = code ? arrondir(appliquerCodePromo(sousTotal, code)) : sousTotal
  const frais = arrondir(calculerFrais(apresRemise, express))
  const total = arrondir(apresRemise + frais)
  return { sousTotal, apresRemise, frais, total }
}