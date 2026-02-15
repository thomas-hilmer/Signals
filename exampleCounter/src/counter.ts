import Signal from "./signals"

export function setupCounter(element: HTMLButtonElement) {
  let count = new Signal(0);
  Signal.effect(() => element.innerText = String((count.get())));
  element.addEventListener('click', () => count.set(count.get() + 1))
}
