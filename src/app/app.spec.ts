import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the password entry', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Merry Christmas');
    expect(compiled.querySelector('input[type="password"]')).toBeTruthy();
  });

  it('should open the chat terminal with the christmas password and send a message', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const passwordInput = fixture.nativeElement.querySelector('#password') as HTMLInputElement;
    passwordInput.value = 'christmas';
    passwordInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    fixture.nativeElement.querySelector('form').dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    const chatInput = fixture.nativeElement.querySelector('#chat-input') as HTMLInputElement;
    expect(chatInput).toBeTruthy();

    chatInput.value = 'Tell me about Christmas';
    chatInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.chat-form').dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    const transcript = fixture.nativeElement.querySelector('.chat-transcript') as HTMLElement;
    expect(transcript.textContent).toContain('Tell me about Christmas');
    expect(transcript.textContent).toContain('Holiday protocol activated');
  });
});
