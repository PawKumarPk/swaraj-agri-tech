import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the Swaraj AgriTech page as Angular content', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('iframe')).toBeNull();
    expect(compiled.querySelector('.hero h1')?.textContent).toContain('Seeds for a Better Future');
    expect(compiled.querySelectorAll('.product-card').length).toBe(9);
  });

  it('should filter products and open their specifications', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const chilliFilter = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.crop-pill'))
      .find((button) => button.textContent?.includes('Chilli'))!;
    chilliFilter.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.product-card').length).toBe(1);
    fixture.nativeElement.querySelector('.btn-details').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.modal-card h2')?.textContent).toContain('Swaraj Chilli');
  });
});
