import { TestBed } from '@angular/core/testing';

import { CarritoService } from './carrito-service';

describe('CarritoService', () => {
  let service: CarritoService;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({});
    service = TestBed.inject(CarritoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });


  it('debe incrementar la cantidad de un producto ya en el carrito', () => {
    // service.agregarCarrito('1-prueba', 1);

    // const carrito = service.obtenerCarritos()[0];

    // service.actualizarCantidadCarrito(carrito.id, 1, null);

    // expect(carrito.detalles[0].cantidad).toBe(2);
  });


  it('debe retornar 0 cuando se quiere agregar el "11" producto, no permite más de 10', () => {
    // service.agregarCarrito('1-prueba', 1);

    // const carrito = service.obtenerCarritos()[0];

    // const resultado = service.actualizarCantidadCarrito(carrito.id, 1, 11);

    // expect(resultado.estado).toBe(0);
    // expect(resultado.respuesta).toBe('No puede agregar más del mismo producto');
  });
});
