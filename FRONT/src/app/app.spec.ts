import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app';

describe('App', () => {
  beforeEach(async () => {

    /* Configuración del módulo de pruebas imitando la estructura de AppModule */
    await TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([])
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();

  });

  /* TEST DE CREACIÓN: Verifica que el componente se instancie correctamente (Requisito de integridad) */
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    /* Comprueba que el componente existe (no es nulo) */
    expect(app).toBeTruthy();
  });

  /* Verifica que el diseño y el título se muestren en el HTML (Requisito 4 de Diseño) */
  it('should render title', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    /* Verifica que la etiqueta h1 contenga el texto esperado del proyecto */
    expect(compiled.querySelector('h1')?.textContent).toContain('TOUGE MASTER');
  });
});
