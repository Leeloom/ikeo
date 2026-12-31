import { Controller } from "@hotwired/stimulus"
import Typed from "typed.js";

const level0Home = ["psst psst","Hej !", "J’ai besoin d’aide ! Que quelqu’un allume la lumière ! Je sais qu’il y a une lampe dans le salon, qui que tu sois peux-tu aller l’allumer ?"]
const level1Cart = [
  "Oh merci beaucoup ! Je peux enfin me présenter !",
  "Salut ! Je m’appelle Koko, j’étais la mascotte de Ikeo, le célèbre site de vente de meubles ! Malheureusement, Ikeo a fait faillite et me voilà bloqué ici...",
  "J'ai besoin de ton aide ! Il me faut un sac à dos pour pouvoir partir d'ici. Je sais que des enfants avaient perdu le leur quelque part..."
]
const level2Cart = [
  "Super ! Maintenant je dois l'acheter mais la seule personne pouvant le faire est l'ancien directeur du magasin dont on a trouvé la carte d'identité : Ingrov Komprod",
  "On a son nom mais il nous manque des informations...",
  "Je sais qu’il existe une pièce secrète sur ce site. Il faut trouver la clé pour y accéder. j’ai entendu dire que la clé était à côté de la porte d’entrée..."
]
const level3Cave =[
  //"Trop bien ! tu as trouvé la pièce secrète ! c'était donc la cave ! Mais olala… il fait tout noir ici…",
   "Ah y voit mieux ! Mais c’est bizarre, un des objets est couvert de poussière, il doit bien y avoir un moyen de le nettoyer…"
]

const level4Cart = [
  "Génial ! On a une adresse de livraison ! Il nous reste maintenant à trouver sa carte bancaire",
  "Oh mais on dirait que la loupe bouge, qu’est-ce-que ça peut bien vouloir dire ?",
  //"J’ai l’impression qu’à certains endroit, la loupe vibre plus fort…"
]

const level5Cart = [
  "Génial ! J’ai enfin tout ce qu'il faut ! Il ne reste plus qu'à payer et je serais enfin libre !"
]

// Pour chaque niveau : la page où Koko parle, son texte et un délai éventuel
const dialogues = {
  0: { page: "/", strings: level0Home },
  1: { page: "/cart", strings: level1Cart },
  2: { page: "/cart", strings: level2Cart },
  3: { page: "/cave", strings: level3Cave, delay: 10000 },
  4: { page: "/cart", strings: level4Cart },
  5: { page: "/cart", strings: level5Cart }
}

// Connects to data-controller="typed"
export default class extends Controller {
  static values = {
    level: Number
  }
  static targets = ["bubble", "span"]

  connect() {
    this.speak(null, 2000);
  }

  okButton(){
    this.bubbleTarget.classList.toggle("d-none");
  }

  // Appelée au chargement de la page, ou au clic sur Koko (evt est alors défini)
  speak(evt, time) {
    clearTimeout(this.timeout)
    if (this.typed) { this.typed.stop() }

    const dialogue = dialogues[this.levelValue]
    if (!dialogue) { return; }
    if (!evt && window.location.pathname !== dialogue.page) { return; }

    this.timeout = setTimeout(() => {
      this.bubbleTarget.classList.remove("d-none");
      this.typed = new Typed(this.spanTarget, { strings: dialogue.strings, typeSpeed: 30 });
    }, (time || 0) + (dialogue.delay || 0));
  }
}
