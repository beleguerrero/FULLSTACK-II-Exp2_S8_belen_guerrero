import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


import { Registro } from './registro';

describe('Registro', () => {
  let component: Registro;
  let fixture: ComponentFixture<Registro>;

  beforeEach(async () => {
    localStorage.clear();
    
    await TestBed.configureTestingModule({
      imports: [
        Registro,
        CommonModule,
        ReactiveFormsModule,
        RouterModule.forRoot([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Registro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debe tener error de correo por formato incorrecto', () => {
    const correo = component.formularioRegistro.controls['correo'];

    correo.setValue('correo.invalido');

    expect(correo.valid).toBeFalsy();
    expect(correo.hasError('email')).toBeTruthy();
  });

  it('debe ser formulario válido cuando los campos cumplen las reglas', () => {
    component.formularioRegistro.controls['nombre'].setValue('Edward Cullen');
    component.formularioRegistro.controls['usuario'].setValue('edward_cullen');
    component.formularioRegistro.controls['correo'].setValue('edward@correo.cl');
    component.formularioRegistro.controls['pass'].setValue('Edward123');
    component.formularioRegistro.controls['re_pass'].setValue('Edward123');
    component.formularioRegistro.controls['fecha_nacimiento'].setValue('1901-01-20');
    component.formularioRegistro.controls['direccion'].setValue('La mansión Cullen');

    component.registrar();

    expect(component.estado).toBe(1);
    expect(component.respuesta).toBe('Usuario creado correctamente');
  });
});

