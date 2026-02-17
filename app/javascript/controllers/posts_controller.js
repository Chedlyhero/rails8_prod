import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ['name', 'output']
  
  connect() {
   
  }

  greet() {
    console.log(this.element)
    let name = this.nameTarget.value
    this.outputTarget.textContent = `hi, ${name}`
  }
}
