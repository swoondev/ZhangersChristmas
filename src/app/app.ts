import { Component, signal } from '@angular/core';

interface ChatMessage {
  role: 'assistant' | 'user';
  content: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly password = signal('');
  protected readonly visible = signal(false);
  protected readonly destination = signal<'sylas' | 'zara' | 'lee' | 'letter-two' | 'christmas' | null>(null);
  protected readonly error = signal('');
  protected readonly chatInput = signal('');
  protected readonly chatMessages = signal<ChatMessage[]>([
    { role: 'assistant', content: "Secure connection established. Welcome to Santa Teng's registry. Send your wishes below." },
  ]);

  // Replace these placeholder URLs with the real gift links.
  private readonly sylasGiftLink = 'https://www.amazon.com/g/WXZMG35J4C8LAG?t=SvL&asin=B07PCMWTSG';
  private readonly zaraGiftLink = 'https://www.amazon.com/g/EJML2L4BSNFSA2?t=SvL&asin=B07PCMWTSG';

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
    } else if (entered === 'christmas') {
      this.destination.set('christmas');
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

  protected sendChatMessage(): void {
    const content = this.chatInput().trim();
    if (!content) {
      return;
    }

    this.chatMessages.update(messages => [
      ...messages,
      { role: 'user', content },
      { role: 'assistant', content: this.getLocalReply(content) },
    ]);
    this.chatInput.set('');
  }

  private getLocalReply(message: string): string {
    const normalized = message.toLowerCase();

    if (normalized.includes('christmas') || normalized.includes('holiday') || normalized.includes('santa')) {
      return 'Holiday protocol activated. Wishing you a bright, cozy Christmas!';
    }
    if (normalized.includes('help')) {
      return 'No commands currently registered, Teng is still working on this terminal...';
    }
    if (normalized.includes('code') || normalized.includes('hacker') || normalized.includes('terminal')) {
      return 'Nice signal. This terminal is secure, but is still under construction';
    }

    return `Message received: "${message}". Teng's registry service is still under construction. Please try again later.`;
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
