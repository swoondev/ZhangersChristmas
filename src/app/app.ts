import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly password = signal('');
  protected readonly visible = signal(false);
  protected readonly destination = signal<'sylas' | 'zara' | 'lee' | 'letter-two' | null>(null);
  protected readonly error = signal('');

  // Replace these placeholder URLs with the real gift links.
  private readonly sylasGiftLink = 'https://example.com/sylas-gift';
  private readonly zaraGiftLink = 'https://example.com/zara-gift';

  protected continueWithPassword(): void {
    const entered = this.password().trim().toLowerCase();

    if (entered === '11.32') {
      this.destination.set('sylas');
      this.error.set('');
    } else if (entered === 'transmitter') {
      this.destination.set('zara');
      this.error.set('');
    } else if (entered === 'ttgctcag') {
      this.destination.set('letter-two');
      this.error.set('');
    } else if (entered === 'wise') {
      this.destination.set('lee');
      this.error.set('');
    } else if (entered.includes('w') && entered.includes('e')) {
      this.error.set('Not quite ilee!');
    }else if (entered.includes('flare') || entered.includes('fire') || entered.includes('mirror')) {
      this.error.set('Nice try Zara, but not quite!');
    }
    else if (entered.includes('radio')) {
      this.error.set('Very close Zara!!');
    } else if (/\d/.test(entered)) {
      this.error.set('Try rounding to 2 decimal places Sylas! :)');
    } else {
      this.error.set('Sorry, try again! :)');
    }
  }

  protected backToPassword(): void {
    this.destination.set(null);
    this.password.set('');
    this.error.set('');
  }

  protected redirectToSylasGift(): void {
    // TODO: Replace with the real Sylas gift link.
    globalThis.location.assign(this.sylasGiftLink);
  }

  protected redirectToZaraGift(): void {
    // TODO: Replace with the real Zara gift link.
    globalThis.location.assign(this.zaraGiftLink);
  }
}
