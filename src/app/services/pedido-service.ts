import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, map, switchMap, throwError } from "rxjs";
import { HttpClient } from "@angular/common/http";

import { Pedido, ProductoCarrito, ResumenCarrito, DetalleEnvio, Usuario } from "./modelos";

import { UsuarioService } from "./usuario-service";
import { CarritoService } from "./carrito-service";


@Injectable({
  providedIn: 'root'
})
export class PedidoService {

	private readonly urlPedidos = 'http://localhost:3000/pedidos';

	private pedidos: Pedido[] = [];

	constructor(
		private usuarioService: UsuarioService,
		private carritoService: CarritoService,
		private http: HttpClient,
	) {
		this.inicializarPedidos();
	}

	private inicializarPedidos(): void {
		this.http.get<Pedido[]>(this.urlPedidos).subscribe({
			next: pedidos => {
				this.pedidos = pedidos;
			},
			error: () => {
				this.pedidos = [];
			}
		});
	}


	apiObtenerPedidosUsuario(usuario_id: string): Observable<Pedido[]> {
		return this.http.get<Pedido[]>(`${this.urlPedidos}?usuario_id=${usuario_id}`).pipe(
			map(pedidos => pedidos ?? null)
		);
	}

	apiCrearPedido(pedido: Pedido): Observable<Pedido> {
		return this.http.post<Pedido>(this.urlPedidos, pedido);
	}

	
	obtenerPedidos(): Pedido[] {
		return [...this.pedidos];
	}

	
	agregarPedido(
		usuario_id		: string | null,
		nombre			: string,
		correo			: string,
		fecha_nacimiento: string,
		es_vip			: boolean,
		carrito_id		: string,
		estado			: string,
		detalle_envio	: DetalleEnvio,
		tipo_pago		: string,
		detalle_pedido	: ProductoCarrito[],
		detalle_totales : ResumenCarrito,
	): Observable<{ estado: number; respuesta: string }> {

		let usuarioObservable: Observable<Usuario>;

		const usuarios = this.usuarioService.obtenerUsuarios();
		if(usuario_id) {
			const usuarioEncontrado = usuarios.find(u => u.id === usuario_id);
			if(!usuarioEncontrado) return of ({ estado: 0, respuesta: 'Usuaio no encontrado' });

			usuarioObservable = of (usuarioEncontrado);
			
		} else {
			// agregar visita
			usuarioObservable = this.usuarioService.registrar({
				nombre: nombre, correo:correo, fecha_nacimiento:fecha_nacimiento, visita: true
			}).pipe(
				switchMap(resultado => {
					if(resultado.usuario === null) return throwError(() => new Error(resultado.respuesta));
					return of (resultado.usuario)
				})
			);
		}

		const carritos = this.carritoService.obtenerCarritos();
		const carritoEncontrado = carritos.find(c => c.id === carrito_id && c.activo === true);
		if(!carritoEncontrado) return of ({ estado: 0, respuesta: 'Carrito no encontrado' });

		return usuarioObservable.pipe(
			switchMap(usuario => {

				const nuevoPedido: Pedido = {
					id				: crypto.randomUUID(),
					usuario_id		: usuario.id,
					es_vip			: es_vip,
					carrito_id		: carrito_id,
					fecha			: new Date(),
					estado			: estado,
					detalle_pedido	: detalle_pedido,
					detalle_envio	: detalle_envio,
					detalle_totales	: detalle_totales,
					tipo_pago		: tipo_pago,
					historial_estado: [{
						estado		: estado,
						fecha		: new Date(),
						observacion	: null
					}]
				};

				return this.apiCrearPedido(nuevoPedido).pipe(
					map(() => usuario)
				);
			}),

			switchMap(usuario => 
				this.carritoService.actualizarCarrito(carrito_id, usuario.id, false, null)
			),

			map(() => ({
				estado: 1,
				respuesta: 'Pedido completado'
			}))

		);
	}
}
