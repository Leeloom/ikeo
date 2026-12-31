import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="door"
export default class extends Controller {
  static targets = ["door","zoom"]
  connect() {
  }
  open(){
    this.doorTarget.classList.toggle("heartbeat");
    this.doorTarget.classList.toggle('open');

    setTimeout(() => {
      this.zoomTarget.classList.toggle('grow');
    }, 2000);


    setTimeout(() => {
      window.location.href = "/";
    }, 4000);

  }

}
