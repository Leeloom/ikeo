import { Controller } from "@hotwired/stimulus"
import { updateGame } from "lib/game"

// Connects to data-controller="level-2"
export default class extends Controller {

  static targets = ["bubble", "progression", "mouse", "brusalii-open", "cursorkey", "key", "homekey", "brusaliicave", "nameCredit"]

  connect() {
    setTimeout(() => {
      const event = new CustomEvent("progess", { detail: { target: this.progressionTarget, desiredWidth: 43 } })
      window.dispatchEvent(event)
    }, 200);
  }

  nameCreditTargetConnected() {
    this.nameCreditTarget.classList.add('green-background')
  }

  takeKey(evt){
    this.cursorkeyTarget.classList.add("custom-cursor");
    this.homekeyTarget.classList.remove("d-none");
    this.brusaliicaveTarget.classList.add("d-none");
    evt.currentTarget.src = "https://res.cloudinary.com/dwwqcadjv/image/upload/v1/development/aaqw22s37ljtnq1fjiexbsc9qx7s";
    evt.currentTarget.removeAttribute('data-action');
  }

  cave(){
    updateGame({ level: 3 })
      .then(() => {
        window.location.href = "/cave";
      })
      .catch(error => console.error('Error:', error));
  }

  openDrawer(evt){
    evt.currentTarget.src = "https://res.cloudinary.com/dwwqcadjv/image/upload/v1686641516/Seed/9-2-5-console-entree-ouverte.jpg";
  }

  closeDrawer(evt){
    evt.currentTarget.src = "https://res.cloudinary.com/dwwqcadjv/image/upload/v1/development/aaqw22s37ljtnq1fjiexbsc9qx7s";
  }

  move(){

  }
}
